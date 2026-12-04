---
type: llm
---
PASS if it covers idempotency enforced in the database, limiting concurrency or pooling connections (for example RDS Proxy), and visibility timeout or partial batch handling.
FAIL if it misses idempotency or connection limits.
