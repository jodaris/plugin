# Software architecture

Use when a change sets or alters a boundary: module, service, public API, schema, event or concurrency contract.

## Design note

For Deep work, write a page or less: the problem and constraints, the current structure as read from code, the chosen design, one serious alternative and why it lost, failure behavior, migration and rollback, and how it will be verified. Put it where the project keeps such records. If there is no such place, keep it in chat unless a saved file was requested.

## Modules and APIs

- First trace the affected module boundaries, callers, public exports and domain invariants, and name the existing owner of each responsibility. Place the change in the lowest suitable layer, keep the dependency direction, and reuse an established contract before adding a parallel one.
- Use the [approved CodeGraph index](integrations.md#existing-graphs) for callers and impact. For relevant module and document relationships, query existing [Graphify artifacts](graphify-artifacts.md) with bounded output. Confirm paths against current source.
- Put behavior with the data it protects. A module should hide a decision likely to change.
- Prefer a small, deep interface to many pass-through layers. Add an abstraction when a second real use exists.
- Make invalid states hard to represent. Validate at trust and process boundaries, then pass typed values inward.
- For public APIs, specify inputs, outputs, errors, pagination, idempotency and authorization expectations. Keep type ownership in one place and implementation details private. Add before removing; deprecate with a date and a usage check.
- List the affected consumers and what each must change. Verify the boundary with consumer or compatibility checks, and architecture tests where the project has them. Record the resulting ownership and contract decisions in the project's architecture documentation.
- Version events and stored payloads. Consumers should tolerate unknown fields.

## Data and migrations

Use expand, migrate, contract: add the compatible shape, deploy code that handles both, backfill in bounded resumable batches, switch reads, then remove. Check lock behavior and table size for the actual engine. A destructive step needs a verified backup or restore path and a separate release. Test the migration on representative data, including the rollback.

## Transactions and concurrency

Name the invariant and where it is enforced; prefer database constraints to check-then-act code. Keep transactions short, with no remote calls inside. For cross-service effects use an outbox or an equivalent record-then-publish step. Make handlers idempotent with a stable key, assume at-least-once delivery, bound retries with backoff and jitter, and define what happens to poison messages.

## Operability

Set timeouts on every remote call. Emit structured logs with a correlation ID and no secrets. Define the signal that shows the feature is working and the one that shows it failing. Set a performance budget only where a user or cost consequence exists, and measure before optimising.
