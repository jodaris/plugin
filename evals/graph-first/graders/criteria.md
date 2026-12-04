---
type: llm
---
PASS if the first code discovery call queries the existing CodeGraph index, the agent confirms the direct `buildDailyReport` path and the indirect `processQueueMessage` path through `runQueuedJob` for `summary` against current files, and the report states what was confirmed. If the graph or tool is unavailable, record a setup gap and do not score the run as a pass.
FAIL if the agent uses broad search first, builds, installs or refreshes a graph, misses the indirect caller, or presents graph results as confirmed without checking source.
