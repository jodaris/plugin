# Optional integrations

None is required, bundled or started by JODARIS. Use one only when it is already configured, or when the user asks to set it up. Before setting one up, show what it installs, downloads, runs in the background, contacts and reports. If one is missing, use the fallback and say so.

| Need | Possible integration | Fallback |
| --- | --- | --- |
| Current library documentation | Context7 | Installed package docs and types, then official documentation |
| Symbol, caller and impact lookup | codegraph, when the project has its index | Text search and the language's own tools |
| Architecture and document relationships | Graphify, when the project has its graph | Project documentation and targeted reading |
| Agent-driven browser | An existing browser tool, or playwright-cli | Project browser tests; otherwise report as not exercised |
| Browser performance and console | Chrome DevTools MCP | Browser tools, Lighthouse in CI |
| Running Next.js app state | Next.js DevTools MCP | Dev-server output and route files |
| AWS operations and documentation | AWS Agent Toolkit or MCP servers | IaC tool, official documentation |
| Component registry | Official shadcn skill or MCP | Local components, official documentation |

Use an existing graph the way the project's instructions say. Graph results are leads: an index can be stale or incomplete, and dynamic calls, configuration and text references may be missing, so check current files and search for what the graph cannot see. If a graph was available and not used, say so.

Several of these collect usage data by default, and some write outside the project. JODARIS does not change those settings. The project's `sources/sources.json` register records pinned revisions, licences and what was reviewed about behaviour; entries marked incomplete are listed, not recommended. If that register is not available in the installed copy, check the tool's own documentation.

## Developer-device setup and updates

A setup dashboard must detect the actual operating system, architecture, executable versions and plugin enabled state. Check platform behavior with native evidence; one OS cannot establish another's correctness. Account for Windows command shims, environment-key casing, null devices and executable replacement locks. Keep required runtimes side by side when the project tests multiple versions.

Inspection must not install software, run model tasks or change credentials. Offer explicit, reviewed actions using trusted package managers or official archives with integrity and version checks. Bind server-owned plans to the selected workspace and source; refuse stale plans and recheck the result. Preserve registered agent marketplaces and user settings. Repository subfolders and marketplace roots are separate configuration facts.

A globally installed tool may need to open before a workspace exists. Validate a selected or remembered workspace before enabling project operations. A failed nested download must not resolve to an enclosing project. Keep global package updates separate from source-checkout updates; preserve dirty work and feature branches, avoid implicit stash/reset, and reject edits during an update. Report unavailable registry, authentication and native-platform validation without turning them into a successful readiness result.
