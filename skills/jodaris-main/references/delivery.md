# Tests, changes and CI

Use the project's test runner, commit style, branch policy and pull-request template. The points below apply where it has none.

- **Tests:** cover changed behaviour and the failure that prompted the work. Test through public behaviour. A regression test should fail without the fix. Do not weaken, skip or delete a failing test to get a pass; report it.
- **Debugging:** reproduce, narrow to the first wrong state, state a cause that explains all the evidence, then fix the cause. After several failed attempts, stop and re-examine the assumption.
- **Self-review:** read the full diff for unrequested changes, leftover debugging, missing error paths, secrets and stale documentation.
- **Commits and pull requests:** commit, push or open a pull request only when asked or when project policy says so. Say what changed, why, how it was verified and what was not.
- **CI:** pin third-party actions, use least-privilege tokens, keep untrusted pull-request code away from secrets, and make required checks actually required. CI enforces; a skill only advises.
- **Local submission gates:** when required, define automated validation once and call the same recipes locally and in CI, with matching runtime/tool versions, configuration, affected-consumer selection, production builds, artifact checks and security scanners. Validate the exact proposed tree and destination base in an isolated checkout; selected-file submissions and conflict resolutions can differ from the working tree. Preserve developer files/index/refs, reject drift, and block on missing tools or failures. A local receipt cannot supply CI provenance or approval. Keep independent remote verification, platform-specific jobs and reviews; state anything that cannot run locally. Never execute candidate programs with inherited deployment credentials.
- **Dependencies:** use the project's package manager and lockfile. Justify a new dependency by what it replaces, and check its licence and maintenance.

Final report: what changed, checks run with their results, checks not run and why, and remaining risk. For a Small task, two sentences are enough.
