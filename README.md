# Formlabs for Claude Code

Prepare an STL, OBJ or 3MF for a Formlabs printer from Claude Code. The plugin uses [formlabs-local-mcp](https://github.com/mkebiclioglu/formlabs-local-mcp) to run PreForm’s orientation, support and layout tools. You can save a job and inspect it before sending anything to a printer.

[Explore the interactive demo](https://mkebiclioglu.github.io/formlabs-claude-skills/) · [Read the plugin guide](https://mkebiclioglu.github.io/formlabs-claude-skills/docs.html)

## Install in Claude Code

You’ll need Claude Code and Node.js 20 or later. Enter these commands one at a time in Claude Code.

```text
/plugin marketplace add mkebiclioglu/formlabs-claude-skills
/plugin install formlabs@formlabs-claude-skills
/formlabs:setup
```

Setup checks Node.js, the MCP connection and PreFormServer. If PreFormServer is missing, setup asks before downloading and verifying it. A successful health check returns the server version. If the commands don’t appear, restart Claude Code and run `/formlabs:setup` again.

The plugin already registers the MCP server. If you use Cursor or Claude Desktop instead, follow the [standalone server instructions](https://github.com/mkebiclioglu/formlabs-local-mcp).

## Prepare your first part

Open Claude Code in a folder under your home directory that contains `bracket.stl`, or substitute your own filename, printer and material.

```text
/formlabs:prep bracket.stl for a Form 4 in Black V5
```

Look for `bracket.form` and `bracket.png` alongside the model. Review the preview, layer height, print time, material estimate and any validation warnings. Open the job in PreForm to inspect the supports.

[![A bracket oriented and supported for the Form 4](docs/demo/x-end-idler.png)](https://mkebiclioglu.github.io/formlabs-claude-skills/)

## Choose a command

| Command | When to use it |
| --- | --- |
| [`/formlabs:setup`](plugins/formlabs/skills/setup/SKILL.md) | Check the installation or diagnose a connection failure. |
| [`/formlabs:prep`](plugins/formlabs/skills/prep/SKILL.md) | Save the job and preview for review. This workflow stops before upload. |
| [`/formlabs:print`](plugins/formlabs/skills/print/SKILL.md) | Prepare the part, review warnings and confirm the destination before upload. |

If you only want to prepare files, set `FORMLABS_TOOLS=prep` in the server environment to disable the upload tool. See the [server configuration](https://github.com/mkebiclioglu/formlabs-local-mcp#configuration) for directory and printer limits.

## Other installation options

The [shell installer](docs/install.sh) and [PowerShell installer](docs/install.ps1) automate installation. Review the appropriate script before running it.

## Contributing

The [marketplace](.claude-plugin/marketplace.json) lists the plugin. Its [MCP configuration](plugins/formlabs/.mcp.json) pins the server version. Run `python3 scripts/validate.py` from the repository root to check the manifests, skills and version pins.

When [reporting a problem](CONTRIBUTING.md), include your printer, material and a redacted transcript of the failed step. Use [Discussions](https://github.com/mkebiclioglu/formlabs-claude-skills/discussions) for questions and [SECURITY.md](SECURITY.md) for security reports.

## License

MIT. This is an independent project with no affiliation with or endorsement from Formlabs Inc.
