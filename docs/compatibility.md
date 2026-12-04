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

The table records the historical install tests. On the `0.1.0-alpha.14` working tree, Claude Code 2.1.331 passed `claude plugin validate --profile directory --strict` with the packaged icon. Directory acceptance, current installed-plugin behavior, Claude Code desktop, Codex desktop, Windows, Linux and minimum supported versions remain unverified.
