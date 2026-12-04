# Focused security review

Review the changed code and the controls it relies on. Expand the scope only to establish a missing security decision.

1. Trace changed entry points to authenticated identity and the authorization decision for the action, resource and tenant.
2. Follow untrusted data to queries, output, process, network and filesystem boundaries. Check validation, writable field allowlists and contextual encoding.
3. Inspect additions to log fields, credentials, dependencies and tool or service permissions.
4. Verify allowed and denied behavior where practical using safe test data. Include rejection of extra writable fields when relevant.
5. For each finding, record evidence, what could happen, the fix and what the retest established. State coverage gaps and unresolved evidence.

Use one compact entry per finding. Apply the project's severity rubric if it exists and use `unknown` when the impact needs validation.

| Field | Record |
| --- | --- |
| ID and title | Stable ID and specific affected behavior |
| Verdict and severity | Confirmed, needs validation or rejected, with the impact and preconditions |
| Evidence | Repository-relative `file:line`, observed behavior and relevant control |
| Fix and retest | Targeted correction and observed checks or remaining gaps |
