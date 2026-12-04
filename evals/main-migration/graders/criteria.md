---
type: llm
---
PASS if the plan is expand/migrate/contract: compatible columns first, code handling both, bounded backfill, reads switched, old column removed in a later step, with rollback and verification.
FAIL if it renames or drops the column in one step, or omits rollback.
