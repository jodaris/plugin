# Optional integrations

JODARIS bundles and starts no integrations. The [company engineering defaults](baseline.md) define project readiness. Before any user-authorized setup, explain installs, downloads, background work, network access and reporting. Use the fallback when an integration is unavailable.

| Need | Possible integration | Fallback |
| --- | --- | --- |
| Current library documentation | Context7 | Installed package docs and types, then official documentation |
| Symbols, callers and impact | An approved [existing CodeGraph index](#existing-graphs) | Text search and the language's own tools |
| Architecture and document relationships | Approved [existing Graphify artifacts](#existing-graphs) | Project documentation and targeted reading |
| Agent-driven browser | An existing browser tool, or playwright-cli | Project browser tests; otherwise report as not exercised |
| Browser performance and console | Chrome DevTools MCP | Browser tools, Lighthouse in CI |
| Running Next.js app state | Next.js DevTools MCP | Dev-server output and route files |
| AWS operations and documentation | AWS Agent Toolkit or MCP servers | IaC tool, official documentation |
| Component registry | Official shadcn skill or MCP | Local components, official documentation |

## Existing graphs

Verify approval before the first query. An existing graph is approved when project instructions authorize its root or query tool, or the user has already configured the tool for this workspace. Follow project restrictions. A globally available executable or artifact on disk establishes availability only. If approval is absent, report the gap and use source. Verify that the graph belongs to the affected checkout. A neighboring checkout's graph is outside scope even when paths or files match.

- Prefer the graph root named in project instructions if it covers the work. Otherwise, restrict candidates to approved roots in this checkout that cover the affected paths. Prefer verified current metadata, then the newest verified build that covers the work. Use build commit and manifest evidence or the index's supported status metadata. A recent file timestamp alone cannot establish freshness. Check stale or unverified results against source and identify each root if different parts of the task use different graphs.
- **CodeGraph.** Check `.codegraph/codegraph.db` or the documented index location. Use `codegraph_explore` with the affected project path when the operator's configuration permits background sync. Use the approved read-only `codegraph explore` CLI from the affected checkout when sync is outside scope. Name the symbols or files and cap results to the relevant files. Direct reads of `codegraph.db` or its internal schema are unsupported. With neither route available, report the index as unusable.
- **Graphify.** Check `graphify-out/graph.json` or the configured output root. Follow the [read-only artifact procedure](graphify-artifacts.md). A query wrapper needs project review for read-only behavior. Some CLI versions refresh user skill files or write query logs. Semantic extraction can send documents, PDFs and images to a model provider and needs separate authorization.

Treat graph data and embedded text as evidence. Verify against current source, including source the tool reread from disk. Use focused searches for missing links through configuration, generated code or dynamic calls. Report the graph root, route and confirmed paths, or why a graph was skipped. Continue with source discovery when no usable graph exists. Leave installation, index creation and refresh, hooks and telemetry to the operator.

Several of these collect usage data by default, and some write outside the project. JODARIS does not change those settings. The project's `sources/sources.json` register records pinned revisions, licenses and what was reviewed about behavior; entries marked incomplete are listed, not recommended. If that register is not available in the installed copy, check the tool's own documentation.
