# Formlabs for Claude Code

[![Monthly npm downloads of formlabs-local-mcp](https://img.shields.io/npm/dm/formlabs-local-mcp?label=MCP%20server%20downloads&color=cb4b23)](https://www.npmjs.com/package/formlabs-local-mcp)

Turn an STL, OBJ, or 3MF into a Formlabs print job from Claude Code. Review the supports, print time, and material estimate before sending anything to a printer.

[Try the interactive demo](https://mkebiclioglu.github.io/formlabs-claude-skills/) · [Plugin guide](https://mkebiclioglu.github.io/formlabs-claude-skills/docs.html) · [Cursor or Claude Desktop](https://github.com/mkebiclioglu/formlabs-local-mcp)

## Install in Claude Code

With Node.js 20 or later installed, enter these commands one at a time in Claude Code.

```text
/plugin marketplace add mkebiclioglu/formlabs-claude-skills
/plugin install formlabs@formlabs-claude-skills
/formlabs:setup
```

The plugin includes the [MCP server](https://github.com/mkebiclioglu/formlabs-local-mcp). Setup asks before downloading PreFormServer if it’s missing.

## Prepare a part

Open Claude Code in a folder under your home directory and use your own filename, printer, and material.

```text
/formlabs:prep bracket.stl for a Form 4 in Tough 2000
```

Open `bracket.form` in PreForm to inspect the supports, or check `bracket.png` for a quick preview. **Prep stops before upload.**

| Command | Use it to |
| --- | --- |
| [`/formlabs:setup`](plugins/formlabs/skills/setup/SKILL.md) | Check the installation and connection. |
| [`/formlabs:prep`](plugins/formlabs/skills/prep/SKILL.md) | Save a job and preview without a printer. |
| [`/formlabs:print`](plugins/formlabs/skills/print/SKILL.md) | Prepare a job and confirm the printer before upload. |

To disable uploads entirely, set `FORMLABS_TOOLS=prep` in the [server configuration](https://github.com/mkebiclioglu/formlabs-local-mcp#configuration).

[Other install options](https://mkebiclioglu.github.io/formlabs-claude-skills/docs.html#install) · [Troubleshooting](https://mkebiclioglu.github.io/formlabs-claude-skills/docs.html#troubleshooting) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

[MIT](LICENSE) · Independent project, unaffiliated with Formlabs Inc.
