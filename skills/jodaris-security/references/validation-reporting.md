# Validate and report findings

A useful finding identifies the affected principal/resource, necessary attacker capability, lower-trust entry point, relevant control and observed or source-established security consequence. Cite current relative file paths and positive line numbers. Bound severity to the supported impact and exploit conditions.

Challenge every candidate: reconstruct the strongest existing control, look for a missing precondition, check whether the API is actually reachable and determine whether the claimed effect follows. Prefer a fresh verifier when available and permitted. Do not infer independent verification from a checkbox authored by the same context.

Use three verdicts:

- `confirmed`: the source trace and sufficient evidence establish the claimed defect. State whether evidence is source-only or a safely reproduced runtime observation.
- `needs-validation`: a precise unresolved fact prevents confirmation. Identify that fact and the bounded next check; use unknown severity until impact is established.
- `rejected`: evidence disproves the proposed defect. Preserve the ID and explanation rather than silently dropping the candidate.

For dynamic validation, use the smallest isolated reproduction and stop after demonstrating the required effect. Keep real credentials, user data, shared services and deployment authority outside the test. Do not execute target-controlled code where network, filesystem, process, resource and credential isolation are insufficient. A container name alone does not establish those controls.

Report the assessed scope and exclusions, source revision and artifact digest, coverage, tool versions and rule or database dates, exit status and errors, evidence freshness, reviewer independence, findings with evidence, fixes, retests and remaining limits. Redact credentials and sensitive inputs. Use a protected location for detailed evidence when needed.

The accompanying `audit-report.schema.json` is an optional version 2 interchange contract. Include every field. Use null or an empty list for facts that were not established and preserve actual versions, times, digests and exit codes. The schema checks shape. A trusted gate applies the remaining requirements using checks such as `scripts/validate-report.mjs`. Use tool status to distinguish completed, failed and skipped checks. Represent each coverage category once. A deployment policy rejects missing, invalid or stale reports, incomplete required coverage and unresolved candidates. Apply the project's approved severity threshold to confirmed findings. A required scanner error or unavailable required reviewer leaves the audit blocked.
