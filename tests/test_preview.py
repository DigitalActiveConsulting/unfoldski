import json
import os
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "plugins/unfoldski/skills/unfoldski/scripts"))
import preview


class PreviewTest(unittest.TestCase):
    @patch("preview.subprocess.run")
    def test_only_same_account_addresses(self, run):
        status = {
            "BackendState": "Running",
            "Self": {"UserID": 1, "TailscaleIPs": ["100.64.0.1"]},
            "Peer": {
                "mine": {"UserID": 1, "TailscaleIPs": ["100.64.0.2"]},
                "other": {"UserID": 2, "TailscaleIPs": ["100.64.0.3"]},
            },
        }
        run.return_value.stdout = json.dumps(status)
        self.assertEqual(preview.tailscale_access(), ("100.64.0.1", {"100.64.0.1", "100.64.0.2"}))
        status["Self"]["UserID"] = 0
        run.return_value.stdout = json.dumps(status)
        with self.assertRaises(ValueError):
            preview.tailscale_access()

    def test_live_files_reject_links(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder).resolve()
            fd = preview.open_directory(root)
            try:
                file = root / "drawing.js"
                for version in [b"first", b"second"]:
                    file.write_bytes(version)
                    self.assertEqual(preview.read_asset(fd, "drawing.js"), version)
                (root / "link").symlink_to(file)
                (root / "dir").symlink_to(root)
                for name in ["link", "dir/drawing.js"]:
                    with self.assertRaises(OSError):
                        preview.read_asset(fd, name)
            finally:
                os.close(fd)


if __name__ == "__main__":
    unittest.main()
