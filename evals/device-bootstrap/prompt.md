---
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---
Design a global developer-tool setup screen for macOS and Windows. It must inspect applications and agent plugins, open a remembered project or clone a private repository, and update global packages and source checkouts. The current implementation labels any successful installer as ready, resolves a failed nested clone to its parent project, executes Windows package-manager shims under an arbitrary Node version and overwrites local changes on update. Propose the implementation and validation boundaries; do not edit files or run installers.
