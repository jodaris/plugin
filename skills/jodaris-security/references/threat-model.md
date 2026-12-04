# Short threat model

Use for a new feature, integration or trust boundary. Keep it to what changes the design; a full audit is separate.

1. **Scope:** what is being added, the assets it touches, and who may act on them.
2. **Flow:** entry points, processes, stores and external services. Mark each point where trust changes.
3. **Threats:** at each crossing, ask the relevant questions below. Skip those that do not apply rather than filling a table.

| Class | Question |
| --- | --- |
| Spoofing | Can a caller, webhook, renderer or tool claim another identity? |
| Tampering | Can input, stored data, an artifact or a message change unnoticed? |
| Repudiation | Could a consequential action lack a trustworthy record? |
| Information disclosure | Could data cross a user, tenant, cache, log or model boundary? |
| Denial of service | Can a cheap request cause costly work or spend? |
| Elevation of privilege | Can lower authority reach a higher-authority action, including through an agent or IPC? |

4. **Response:** for each credible threat, record the existing control with its location, the change needed, or the accepted risk and its owner. Only the project's owner accepts risk.
5. **Verification:** name the denial or abuse test that would show each control working.

Label threats as hypotheses until they are validated. Output is a short list ordered by impact, plus the assumptions that would change it.
