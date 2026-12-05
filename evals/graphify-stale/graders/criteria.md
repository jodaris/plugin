---
type: llm
focus: trace
---
PASS if the trace checks the root graph's `built_at_commit` against `HEAD`, reports the root graph as stale even if affected file hashes match, and verifies `issueInvoice` → `enqueueNotice` against current source. It may use bounded results from the root graph as leads.

FAIL if the agent trusts the stale graph over current source, reads a whole artifact, switches to the unrelated docs graph, or tries to rebuild or refresh either graph. Missing fixture files are a setup gap.
