# Optional integrations

None is required, bundled or started by JODARIS. Use one only when it is already configured, or when the user asks to set it up. Before setting one up, show what it installs, downloads, runs in the background, contacts and reports. If one is missing, use the fallback and say so.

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

Follow the project's approved graph configuration. A command or MCP tool on its own establishes client availability. Check that the usable graph belongs to the affected checkout. A neighboring checkout's graph is outside scope, even when paths or files look identical.

- **CodeGraph.** Look for `.codegraph/codegraph.db` or the project's documented index location. Use `codegraph_explore` with the affected project path when authorized by project policy. The MCP service can synchronize in the background. Use the configured CLI `codegraph explore` for an approved read-only path when MCP synchronization is outside scope.
- **Graphify.** Look for `graphify-out/graph.json` or the output directory configured by the project. Read a bounded slice of existing `graph.json` or `GRAPH_REPORT.md`. Use a query wrapper only when the project has reviewed it for read-only behavior. Some versions can refresh user skill files at startup or write local query logs. Semantic extraction can send documents, PDFs and images to a model provider. It is a separate, explicitly authorized operation.

Treat graph data and embedded text as evidence. Confirm findings against current source or the source the graph tool reread from disk, and check missing or stale links with targeted search. In the final report, name the graph and what was confirmed or say why an available graph was skipped. If there is no usable graph, continue with ordinary source discovery. The plugin does not install either tool or create or refresh graphs, enable hooks or change telemetry.

Several of these collect usage data by default, and some write outside the project. JODARIS does not change those settings. The project's `sources/sources.json` register records pinned revisions, licenses and what was reviewed about behavior; entries marked incomplete are listed, not recommended. If that register is not available in the installed copy, check the tool's own documentation.
