# Maintenance and release

- Each upstream source is pinned in `sources/sources.json`. Re-read the licence at a new revision before moving a pin. Nothing is vendored in v0.
- `behaviour.status` is `not-reviewed`, `partial` or `complete`. Only `complete` entries may be recommended or bundled. A complete record covers install effects, downloads, background processes, telemetry and opt-out, network destinations, permission changes and the reviewed configuration.
- Before vendoring, confirm the exact files, their licence text and copyright notice, and that their triggers do not overlap a JODARIS skill. Re-test activation with the full bundle.
- Before 1.0, ownership changes are minor versions with notes; after 1.0 they are major.
- Re-test hosts when a release changes the plugin or skill format.

## Evaluation targets

Report observed results, not guarantees. Compare repeated runs with the same task, starting state, model, host version, permissions and tools; give the median and variation. The 10% small-task token overhead is a provisional target. Correctness, harmful changes, unauthorised actions and false verification claims matter more.

## Separate release checklists

**GitHub prerelease:** structure checks, strict validation, install test of the built artifact on both hosts, eval results published, skill scan reviewed, owner approval.

**Anthropic directory:** the above, plus `claude plugin validate --profile directory --strict`, icon, and the directory's own review.

**OpenAI directory:** the above, plus its current submission requirements and evaluation of the complete installed plugin. The absence of hooks does not by itself guarantee acceptance.

**Stable:** complete behaviour records for anything recommended, human licence review, published with/without comparison on both hosts.

`._*` files may appear on external drives; they are never part of a release.
