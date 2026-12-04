# Compatibility

Tested 2026-11-25 on macOS (Darwin 25.5.0). Blank or "not tested" means exactly that.

| Capability | Claude Code CLI 2.1.331 | Codex CLI 0.170.0 |
| --- | --- | --- |
| Manifest | `.claude-plugin/plugin.json`; `claude plugin validate --strict` passes | Root `plugin.json`; the CLI's plugin commands expose no validate command |
| Marketplace | `.claude-plugin/marketplace.json`; add and install work | `.agents/plugins/marketplace.json`; add and install work |
| Clean install | Three skills, no agents, hooks, MCP or LSP servers (isolated config) | Three skills copied to the plugin cache (isolated config) |
| Skill activation | Tested from the plugin directory through `claude plugin eval` | Tested through the installed plugin (and earlier as project skills in `.agents/skills`) |
| Hooks, MCP | None shipped | None shipped |
| Always-on cost | About 307 tokens (estimate by `claude plugin details`) | Not measured |

Not tested: Claude Code desktop, Codex desktop, Windows, Linux, both public directories, minimum supported versions. `claude plugin validate --profile directory --strict` fails on one warning: no icon.
