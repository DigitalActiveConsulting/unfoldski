#!/usr/bin/env python3
"""Serve one local Unfoldski drawing to the owner's Tailscale devices."""

import argparse
import ipaddress
import json
import math
import os
from pathlib import Path
import re
import stat
import subprocess
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit


STUDIO_ASSETS = {
    "studio.html": "text/html; charset=utf-8",
    "brand.js": "text/javascript; charset=utf-8",
    "guide.js": "text/javascript; charset=utf-8",
    "mermaid.min.js": "text/javascript; charset=utf-8",
    "page.js": "text/javascript; charset=utf-8",
}
TAILSCALE_IPV4 = ipaddress.ip_network("100.64.0.0/10")


def tailscale_access():
    """Return the bind address and addresses owned by the same Tailscale user."""
    result = subprocess.run(
        ["tailscale", "status", "--json"], capture_output=True, text=True,
        timeout=15, check=True,
    )
    status = json.loads(result.stdout)
    if not isinstance(status, dict) or status.get("BackendState") != "Running":
        raise ValueError("Tailscale must be running")
    own = status.get("Self")
    if not isinstance(own, dict):
        raise ValueError("Tailscale did not identify this device")
    user_id = own.get("UserID")
    if type(user_id) is not int or user_id <= 0:
        raise ValueError("Tailscale must identify a nonzero owner user ID")

    def addresses(device):
        values = device.get("TailscaleIPs", [])
        if not isinstance(values, list):
            raise ValueError("Tailscale returned invalid device addresses")
        parsed = [ipaddress.ip_address(value) for value in values]
        return {str(ip) for ip in parsed if ip.version == 4 and ip in TAILSCALE_IPV4}

    own_ips = addresses(own)
    if len(own_ips) != 1:
        raise ValueError("Tailscale must provide exactly one self IPv4 address")
    peers = status.get("Peer", {})
    if not isinstance(peers, dict):
        raise ValueError("Tailscale returned an invalid peer list")
    allowed = set(own_ips)
    for peer in peers.values():
        if not isinstance(peer, dict):
            raise ValueError("Tailscale returned an invalid peer")
        if type(peer.get("UserID")) is int and peer["UserID"] == user_id:
            allowed.update(addresses(peer))
    return next(iter(own_ips)), frozenset(allowed)


def open_directory(path):
    """Open an absolute directory without following any symlink component."""
    flags = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW
    fd = os.open("/", flags)
    try:
        for part in path.parts[1:]:
            child = os.open(part, flags, dir_fd=fd)
            os.close(fd)
            fd = child
        return fd
    except BaseException:
        os.close(fd)
        raise


def read_asset(root_fd, relative):
    """Read an allowlisted regular file through directories opened without links."""
    fd = os.dup(root_fd)
    try:
        parts = relative.split("/")
        for part in parts[:-1]:
            child = os.open(
                part, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW, dir_fd=fd,
            )
            os.close(fd)
            fd = child
        file_fd = os.open(
            parts[-1], os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=fd,
        )
        with os.fdopen(file_fd, "rb") as asset:
            if not stat.S_ISREG(os.fstat(asset.fileno()).st_mode):
                raise ValueError("Preview assets must be regular files")
            return asset.read()
    finally:
        os.close(fd)


class PreviewServer(ThreadingHTTPServer):
    daemon_threads = True

    def __init__(self, address, root_fd, drawing_id, allowed, seconds):
        self.root_fd = root_fd
        self.allowed = allowed
        self.deadline = time.monotonic() + seconds
        self.target = "/studio/studio.html#" + drawing_id
        self.index = ("window.DRAWINGS = " + json.dumps([drawing_id]) + ";\n").encode()
        self.assets = {
            "/studio/" + name: ("studio/" + name, content_type)
            for name, content_type in STUDIO_ASSETS.items()
        }
        drawing = "library/" + drawing_id + "/drawing.js"
        self.assets["/" + drawing] = (drawing, "text/javascript; charset=utf-8")
        super().__init__(address, PreviewHandler)

    def verify_request(self, request, client_address):
        return client_address[0] in self.allowed and time.monotonic() < self.deadline


class PreviewHandler(BaseHTTPRequestHandler):
    server_version = "UnfoldskiPreview"
    sys_version = ""
    timeout = 5

    def log_message(self, format, *args):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("X-Frame-Options", "DENY")
        super().end_headers()

    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        if time.monotonic() >= self.server.deadline:
            self.send_error(410, "Preview expired")
            return
        address, port = self.server.server_address
        if self.headers.get_all("Host") != [f"{address}:{port}"]:
            self.send_error(403, "Unrecognized preview host")
            return
        try:
            url = urlsplit(self.path)
        except ValueError:
            self.send_error(404)
            return
        if url.scheme or url.netloc or url.fragment:
            self.send_error(404)
            return
        if url.path == "/":
            self.send_response(302)
            self.send_header("Location", self.server.target)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        if url.path == "/studio/index.js":
            body = self.server.index
            content_type = "text/javascript; charset=utf-8"
        elif url.path in self.server.assets:
            relative, content_type = self.server.assets[url.path]
            try:
                body = read_asset(self.server.root_fd, relative)
            except (OSError, ValueError):
                self.send_error(404, "Preview asset unavailable")
                return
        else:
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if self.command != "HEAD":
            try:
                self.wfile.write(body)
            except (BrokenPipeError, ConnectionResetError, TimeoutError):
                pass


def port_number(value):
    number = int(value)
    if not 1 <= number <= 65535:
        raise argparse.ArgumentTypeError("port must be between 1 and 65535")
    return number


def duration(value):
    seconds = float(value)
    if not math.isfinite(seconds) or not 0 < seconds <= threading.TIMEOUT_MAX:
        raise argparse.ArgumentTypeError("seconds must be a positive finite duration")
    return seconds


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("drawing_id", help="existing drawing ID under ~/temp/unfoldski/library")
    parser.add_argument("--port", required=True, type=port_number)
    parser.add_argument("--seconds", type=duration, default=86400,
                        help="preview lifetime in seconds (default: 86400)")
    args = parser.parse_args()
    if not re.fullmatch(r"[a-z0-9-]+", args.drawing_id):
        parser.error("drawing ID must contain only lowercase letters, digits and hyphens")
    root_fd = None
    try:
        if (not hasattr(os, "O_NOFOLLOW") or not hasattr(os, "O_DIRECTORY")
                or os.open not in os.supports_dir_fd):
            raise ValueError("This platform cannot safely open preview files")
        address, allowed = tailscale_access()
        root_fd = open_directory(Path.home() / "temp" / "unfoldski")
        assets = ["studio/" + name for name in STUDIO_ASSETS]
        assets.append("library/" + args.drawing_id + "/drawing.js")
        for relative in assets:
            try:
                read_asset(root_fd, relative)
            except (OSError, ValueError) as error:
                raise ValueError("Missing or unsafe preview asset: " + relative) from error
        with PreviewServer((address, args.port), root_fd, args.drawing_id,
                           allowed, args.seconds) as server:
            timer = threading.Timer(max(0, server.deadline - time.monotonic()), server.shutdown)
            timer.daemon = True
            timer.start()
            print(f"http://{address}:{args.port}{server.target}", flush=True)
            try:
                server.serve_forever(poll_interval=0.1)
            finally:
                timer.cancel()
    except KeyboardInterrupt:
        return 0
    except (OSError, ValueError, TypeError, subprocess.SubprocessError) as error:
        if isinstance(error, subprocess.CalledProcessError):
            message = "tailscale status failed"
        elif isinstance(error, subprocess.TimeoutExpired):
            message = "tailscale status timed out"
        else:
            message = str(error)
        print("Preview unavailable: " + message, file=sys.stderr)
        return 1
    finally:
        if root_fd is not None:
            os.close(root_fd)
    return 0


if __name__ == "__main__":
    sys.exit(main())
