# Validate and report findings

A useful finding identifies the affected principal/resource, necessary attacker capability, lower-trust entry point, relevant control and observed or source-established security consequence. Cite current relative file paths and positive line numbers. Bound severity to the supported impact and exploit conditions.

Challenge every candidate: reconstruct the strongest existing control, look for a missing precondition, check whether the API is actually reachable and determine whether the claimed effect follows. Prefer a fresh verifier when available and permitted. Do not infer independent verification from a checkbox authored by the same context.

Use three verdicts:

- `confirmed`: the source trace and sufficient evidence establish the claimed defect. State whether evidence is source-only or a safely reproduced runtime observation.
- `needs-validation`: a precise unresolved fact prevents confirmation. Identify that fact and the bounded next check; use unknown severity until impact is established.
- `rejected`: evidence disproves the proposed defect. Preserve the ID and explanation rather than silently dropping the candidate.

For dynamic validation, use the smallest isolated reproduction and stop after demonstrating the required effect. Keep real credentials, user data, shared services and deployment authority outside the test. Do not execute target-controlled code where network, filesystem, process, resource and credential isolation are insufficient. A container name alone does not establish those controls.

Reports should include assessed scope and exclusions, revision and artifact digest where applicable, coverage, each tool run with version, rule or database date, exit status and errors, evidence freshness, reviewer independence, findings/evidence, fixes and retest results, and remaining limitations. Redact credentials and private payloads; reference protected evidence locations when needed. Avoid raw secrets in console logs, public comments or artifacts.

The accompanying `audit-report.schema.json` is an optional interchange contract (version 2). Every field is present; use null, or an empty list, for facts that were not established. Do not guess versions, dates, digests or exit codes. The schema fixes the shape only, so that hosts can enforce it as strict output; a consuming gate checks the remaining rules (the JODARIS repository has a reference, `scripts/validate-report.mjs`). List a tool only if it was run or attempted: `status` distinguishes completed, failed and skipped runs. All coverage categories must be represented once by a strict consuming gate. A deployment policy should reject missing/invalid/stale reports, incomplete coverage and unresolved candidates, and apply its severity threshold to confirmed findings. Confirmed high/critical findings normally block promotion. A scanner error or unavailable reviewer is a blocked audit, not a pass.
