# Audit coverage

Begin with the exact repository/revision or artifact digest and the assessment boundary. Record whether this is source, a change set, an assembled artifact or a deployed test environment. State the important assets, principals, external dependencies and assumptions. Inspect architecture from implementation rather than trusting a prior report.

For each relevant surface, record a reviewed check and source evidence, a reason it does not apply, or a blocker. Include identity/access, input/output handling, secrets/dependencies, deployment, availability and AI/agent authority. Subdivide large surfaces into concrete entry points and operations. A file list or scanner success alone does not establish coverage.

Trace each candidate across its entry point, transformations, security decision and affected sink/resource. Check reads and mutations, secondary APIs, background work and export/restore paths. Look for controls elsewhere in the call path before declaring a bypass. Treat configuration defaults and provider/framework behavior as assumptions until checked.

Use prior findings to avoid rediscovering the same root cause, while revalidating affected evidence against current source. Keep a stable finding ID across revisions. A changed dependency, workflow, artifact or security configuration invalidates evidence for that input; a previous clean commit is not the current candidate's audit.

For limited reviews, report the assessed slice. For full audits, explicitly record incomplete surfaces and tool failures. Do not widen a public URL or repository into an inferred authorization to scan its organization, customers or infrastructure.
