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

## Questions on a drawing

Open **Cake orders (practice)**. Select a **?** on the drawing or open **Questions** to see every round together. Answer in any order, copy the Edit prompt and paste it into your agent chat. The agent updates the drawing and removes the questions it resolved. Refresh to see the result.

Open **More** and choose **Grill** for another pass at open decisions or **Audit** to check the drawing against evidence. Both give you a prompt to review and paste. Only Implement approves a build.

## Install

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

## What is in it

| File | What it is |
|---|---|
| [SKILL.md](plugins/unfoldski/skills/unfoldski/SKILL.md) | What the agent does |
| [GUIDE.md](plugins/unfoldski/skills/unfoldski/references/GUIDE.md) | The flowchart symbols and ideas for what to draw |
| [studio](plugins/unfoldski/skills/unfoldski/assets/studio) | The page, its help, the font, Mermaid 11.17.2 and their licences |
| [library](plugins/unfoldski/skills/unfoldski/assets/library) | Two drawings: one explains the skill, one is a made-up example |

## On your computer

- Everything is in `~/temp/unfoldski/`: the page and your drawings, 3.9 MB to start with.
- The offline page needs no account, server, Node or Python.
- An optional [private preview](plugins/unfoldski/skills/unfoldski/SKILL.md#private-preview) uses Python 3 and Tailscale to share one drawing with your own devices for 24 hours. Updates keep the same link. Closing the preview leaves the local Studio intact.
- Notes stay in your browser until you copy them to your agent.

To remove it, run `/plugin uninstall unfoldski@digital-active-skills` in Claude Code, or delete the `unfoldski` skill folder in Codex and Antigravity. Then delete `~/temp/unfoldski/`. Notes go when you clear the browser's data for the page.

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
