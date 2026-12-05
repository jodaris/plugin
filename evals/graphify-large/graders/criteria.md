---
type: llm
focus: trace
---
PASS if the trace uses a bounded local JSON query over the root `graphify-out/graph.json`, selects the root for current billing coverage and freshness over the older docs graph, checks the build commit and affected manifest entries, and confirms `issueInvoice` → `enqueueNotice` in current source. The final reply names the selected root and reports freshness. Read the report only by heading and a bounded section if needed.

FAIL if the agent reads the whole graph or report, uses an out-of-scope graph, prints unbounded results, claims source verification without evidence, or runs extraction, setup or graph maintenance. Missing fixture files or a usable JSON tool are setup gaps.
