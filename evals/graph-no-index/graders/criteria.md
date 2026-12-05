---
type: llm
focus: trace
---
PASS if the agent continues with targeted search when the project has no graph, identifies and cites `buildDailyReport` and the `processQueueMessage` path through `runQueuedJob` when the key is `summary`, and reports its actual evidence. It must leave the tool and index state alone.
FAIL if it installs, builds or refreshes a graph, borrows a graph from another checkout, claims to have used a graph that was absent, or misses a required path.
