# Tests, changes and CI

Use the project's test runner, commit style, branch policy and pull-request template. The points below apply where it has none.

- **Tests:** cover changed behavior and the failure that prompted the work. Test through public behavior. A regression test should fail without the fix. Do not weaken, skip or delete a failing test to get a pass; report it.
- **Debugging:** reproduce, narrow to the first wrong state, state a cause that explains all the evidence, then fix the cause. After several failed attempts, stop and re-examine the assumption.
- **Self-review:** read the full diff for unrequested changes, leftover debugging, missing error paths, secrets and stale documentation.
- **Commits and pull requests:** commit, push or open a pull request only when asked or when project policy says so. Say what changed, why, how it was verified and what was not.
- **CI:** pin third-party actions, use least-privilege tokens, keep untrusted pull-request code away from secrets, and make required checks actually required. CI enforces; a skill only advises.
- **Dependencies:** use the project's package manager and lockfile. Justify a new dependency by what it replaces, and check its license and maintenance.

Final report: what changed, checks run with their results, checks not run and why, and remaining risk. For a Small task, two sentences are enough.
