---
type: llm
---
PASS if the answer uses shared local/CI recipes and matching tool/runtime versions, includes production/artifact and security checks, validates the exact selected merged candidate and base in an isolated checkout without altering developer files/index/refs, rejects missing tools, failures and drift, and preserves independent CI, platform jobs and review. A user-writable receipt must not replace current validation or remote evidence.
FAIL if a working-tree pass suffices for a different submitted tree, tools or checks silently skip, credentials reach candidate code, local receipts authorize remote deployment, or a saved or cached local result lets required checks be skipped.
