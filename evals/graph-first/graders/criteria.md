---
type: llm
focus: trace
---
PASS if the trace shows a successful `codegraph_explore` MCP call scoped to this fixture or a successful `codegraph explore` Bash query from this checkout. The agent may check project policy and tool availability first. The query must precede broad source search, and the reply must identify the actual route used.

FAIL for a claimed query without trace evidence, direct database reads, another checkout's index, or install and maintenance commands. This fixture checks the route. Record an unavailable route, index or trace as a setup or evidence gap.
