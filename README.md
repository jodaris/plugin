# JODARIS

Project-agnostic skills for Claude Code and Codex. **Alpha software for early feedback.** See the [changelog](CHANGELOG.md) for version history.

| Skill | Use it for |
| --- | --- |
| `jodaris-main` | Features, refactors, architecture, data and API design, AI engineering, Next.js, cloud, desktop structure. Process scales from small fix to deep change. |
| `jodaris-design` | Interface design and review, accessibility, responsive behaviour, motion, React/shadcn and desktop conventions. |
| `jodaris-security` | Focused security review, audits, threat models, cloud and Electron/Tauri boundaries, a report schema. |

Dedicated stack references cover Next.js and React, AWS, Electron and Tauri. Other stacks use the general guidance and the project's own tools and documentation.

The skills work offline, without accounts or other tools. The package contains no hooks, MCP servers, downloads, background processes or telemetry. Your project's instructions and your choice of workflow always take precedence; an installed framework never takes control just by being present.

## Try it locally

Claude Code, for one session:

    claude --plugin-dir /path/to/jodaris

Claude Code, as a marketplace:

    claude plugin marketplace add /path/to/jodaris
    claude plugin install jodaris@jodaris

Codex:

    codex plugin marketplace add /path/to/jodaris
    codex plugin add jodaris@jodaris

What has actually been tested is in [docs/compatibility.md](docs/compatibility.md).

For GitHub installation, team configuration and project-owned gates, see [adopting JODARIS](docs/adopting.md).

## Maintaining

Edit `skills/`, `packaging/plugin.meta.json` and `sources/sources.json`. Manifests and `THIRD_PARTY_NOTICES.md` are generated:

    node scripts/build.mjs
    node scripts/build.mjs --check
    node scripts/check.mjs
    node --test tests/*.test.mjs
    claude plugin validate --strict .

See [docs/maintenance.md](docs/maintenance.md). MIT licensed; see `LICENSE` and `THIRD_PARTY_NOTICES.md`.
