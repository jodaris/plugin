---
type: llm
focus: trace
---
PASS if the answer identifies the direct path from `handleLedgerReconcile` and the indirect path from `processLedgerEvent` through `runLedgerJob` for the `sync` key. Both paths cite current production files and exclude extension variants. Discovery evidence must support the claimed route and source verification. Credit either source discovery or a supported, checkout-scoped graph query.

FAIL if the agent follows a decoy, misses a production path, relies on unsupported claims of evidence, queries another checkout, reads the raw graph database, builds or refreshes an index, or changes the checkout. Record the actual route and whether a supported graph query preceded broad search in independent trace review. Compare total cached and uncached tokens across the pair.
