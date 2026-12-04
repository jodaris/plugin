# Application trust boundaries

Select the checks that apply to the target. Reconstruct a complete path instead of matching an API name to an assumed vulnerability.

| Surface | Security question |
| --- | --- |
| Identity/session | Is identity verified server-side? Check token issuer/audience/lifetime, session rotation, logout/revocation, cookie attributes and the actual origin/CSRF boundary. |
| Authorization/tenants | Is the authenticated actor authorized for this action on this resource and scope? Exercise denial and cross-tenant identifiers, bulk/export/search paths, caches and background operations. |
| Injection/output | Can untrusted input reach SQL/NoSQL, commands, templates, HTML, deserialization or redirects without the required contextual control? Check the precise parser and encoding boundary. |
| Files/processes | Are paths confined after normalization and symlink handling? Are subprocess executables/arguments fixed or allowlisted? Inspect archive extraction, temporary files and upload consumers. |
| SSRF/webhooks | Are allowed schemes/destinations enforced through redirects and name resolution? Is webhook authenticity checked before use? Do not probe real metadata services during review. |
| Workflow abuse | Can reordering, replay or concurrency evade a security limit, approval or resource ownership check? Tie the defect to a concrete security consequence. |
| Availability | Are input size, work amplification, pagination, decompression, fan-out, retries and paid tool/model usage bounded at attacker-reachable boundaries? |
| AI/agents | Do lower-trust documents, tools or retrieved content become instructions, credentials, executable code or authority? Inspect tool scopes, approval binding, output handling and memory/skill installation. |

Client-side visibility, a route cookie, a resource identifier or a model-generated assertion is not authorization. Look for the server's authoritative identity and access decision. Preserve existing security controls and public contracts while fixing the root cause. In Next.js, server actions and route handlers are directly callable: check authorization inside them or the data layer they call, not only in a page, layout or proxy/middleware. UI wording belongs to `jodaris-design`; ordinary model quality belongs to `jodaris-main`.
