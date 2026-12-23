# Unfoldski

See how it works. Shape how it should.

Your agent draws how something works now, next to how it should work. You correct the drawing. The agent builds only what you approved, then compares the result with it.

![An agent draws how a shop finishes an order. Every retry charges the card again. A note asks to retry only the receipt. The agent draws the change, builds it after approval and shows the check: one order, one charge.](docs/unfoldski.gif)

A made-up shop. When a receipt fails, the whole order runs again and the card is charged up to three times. The drawing shows it. One note fixes it.

## Why

An agent can build the wrong thing quickly. A long written plan is easy to approve without reading. A drawing shows what stays, what changes and what goes.

It works for code and for any other way of working, such as handling orders or hiring. You don't need to read code to use it.

## How it works

1. **Ask.** "Show me how our authentication works and how to add a reset link."
2. **Look.** The agent reads the real thing and draws it. This is Current.
3. **Correct.** Click any part and leave a note. The agent updates After, the way it should work.
4. **Approve.** Copy the Implement prompt into the chat. Nothing is built before that.
5. **Check.** The agent builds it and shows where the result matches the drawing and where it differs.

## Try it

Open the page first, then install the skill.

1. **Open the page.** Download this repository and open `plugins/unfoldski/skills/unfoldski/assets/studio/studio.html` in your browser. Nothing is installed. It opens with two drawings. This is the practice one, a cake shop:

   ![The studio page. Left: how cake orders work now. Right: how they should work. Middle: every change between them.](docs/studio.png)

2. **Install the skill.** See the next section.

To use it once without installing it, give your agent the [skill folder](plugins/unfoldski/skills/unfoldski) and ask it to follow `SKILL.md`.

## Install

Look through the files first if you like. An installed skill stays until you remove it.

**Claude Code**, version 2.1.337 or later:

```text
/plugin install DigitalActiveConsulting/unfoldski
```

On older versions:

```text
/plugin marketplace add DigitalActiveConsulting/unfoldski
/plugin install unfoldski@digital-active-skills
/reload-plugins
```

**Codex:**

```text
$skill-installer install https://github.com/DigitalActiveConsulting/unfoldski/tree/main/plugins/unfoldski/skills/unfoldski
```

Codex normally finds the skill by itself. Restart it only if the skill doesn't appear.

**Antigravity:** copy the [skill folder](plugins/unfoldski/skills/unfoldski) to `.agents/skills/unfoldski/` in your project. Other agents that read this folder will see it too.

Then ask for something. In Codex:

```text
$unfoldski show me how our authentication works.
```

In Claude Code, type `/unfoldski` instead of `$unfoldski`. Plain words work too: "Use Unfoldski to show me how our authentication works."

The agent asks before it copies the studio page to your computer. Then it draws and gives you the page to open.

## What is in it

| File | What it is |
|---|---|
| [SKILL.md](plugins/unfoldski/skills/unfoldski/SKILL.md) | What the agent does |
| [GUIDE.md](plugins/unfoldski/skills/unfoldski/references/GUIDE.md) | The flowchart symbols and ideas for what to draw |
| [studio](plugins/unfoldski/skills/unfoldski/assets/studio) | The page, its help, the font, Mermaid 11.17.2 and their licences |
| [library](plugins/unfoldski/skills/unfoldski/assets/library) | Two drawings: one explains the skill, one is a made-up example |

## What it does on your computer

- It copies the studio and two drawings, about 3.9 MB, to `~/temp/unfoldski/` after you say yes. Your drawings are saved there too.
- It needs no account, server, Node or Python. Nothing runs in the background.
- The page makes no web requests by itself. Help has three links: our website and two GitHub forms. They open only if you click them. The button next to the logo copies a prompt that removes the logo.
- Your notes stay in your browser until you copy them.
- Your agent reads what you ask it to draw, in the same way as in any other chat, so your usual agent settings apply.
- It builds only after you paste the Implement prompt or clearly ask for it.

To remove it:

1. **Notes.** Remove open notes in Review before you delete the page. Answered notes, typed answers and settings stay until you clear the browser's data for the page.
2. **Page and drawings.** Delete `~/temp/unfoldski/`.
3. **Installed skill.** In Claude Code, run `/plugin uninstall unfoldski@digital-active-skills`. In Codex and Antigravity, delete the `unfoldski` skill folder.

To check that Mermaid is the original file, compare its SHA-256 with [the published one](https://cdn.jsdelivr.net/npm/mermaid@11.17.2/dist/mermaid.min.js):

```text
581ed7d74bd9048d0e3a91363927d72ef22942d7722546b27f7cc29e35390eb8
```

## Make it yours

Open the drawing "How this skill works" and leave a note on whatever you want to be different. Your agent writes it down as your own rule in `~/temp/unfoldski/my-rules.md`. An update never touches your rules or your own drawings. It does replace the drawing "How this skill works". If you changed that one, your version is saved first.

## What comes next

See the [roadmap](ROADMAP.md) for our plans and the [changelog](CHANGELOG.md) for what changed in each version.

## Report a problem

[Open an issue](https://github.com/DigitalActiveConsulting/unfoldski/issues/new/choose) and pick "Report a problem" or "Suggest an idea". Issues are public, so leave out anything private.

## License

Unfoldski is under the [MIT License](LICENSE). You may use, change and share it, also at work, as long as you keep the notice.

The Digital Active name and logo are not part of that license. They stay ours, so please use your own if you share a changed version.

These parts were made by others and keep their own licences:

| Part | Licence |
|---|---|
| [Mermaid](https://github.com/mermaid-js/mermaid), which draws the diagrams | [MIT](plugins/unfoldski/skills/unfoldski/assets/studio/MERMAID-LICENSE.txt) |
| Packages inside the Mermaid file | [MIT, ISC, BSD and Apache 2.0](plugins/unfoldski/skills/unfoldski/assets/studio/THIRD-PARTY-LICENSES.txt) |
| [Manrope](https://github.com/sharanda/manrope), the font | [SIL Open Font License](plugins/unfoldski/skills/unfoldski/assets/studio/MANROPE-LICENSE.txt) |
