# Generic UI and upstream watch evaluation

- **Date** 5 December 2026
- **Candidate** `0.1.0-alpha.17`
- **Hosts** Node 25.4.0, Claude Code 2.1.337, Codex CLI 0.170.0

## Local evidence

The rebuild, generated-file check, offline structure check, offline Python schema test, both strict Claude validation profiles and all nine Node tests passed. Workflow YAML and fixture shell syntax passed. All seven new cases parsed, scaffolded into temporary folders and passed inline JavaScript syntax checks where applicable. The five status tests cover an unchanged head, unrelated changes, watched changes including additions and removals, API errors and truncated trees. The live run returned exit 0 for both sources. All seven watched files exist at the pins. A separate live comparison against unslop's parent commit exercised GitHub tree reads and found no changes to watched paths.

SHA-256 recomputation matched the register for unslop's `LICENSE` and both copies of Hallmark's `LICENSE`. Static source inspection found that Hallmark's separate sloplint renderer can fetch linked stylesheets when given a URL. Human review of the CC BY 4.0 influence credit, a deeper sloplint behavior review, and watch lists for the other adapted sources are pending. At alpha.17, upstream workflow validation was local and hosted execution was pending.

## Model evals

| Cases | Scope |
| --- | --- |
| `design-generic-heavy`, `design-redesign-preserve` | Audit and direction before edits, preservation, truthful states and evidence |
| `design-polish-light`, `design-no-generic`, `design-audit-only` | Scoped edits, brand exceptions, near-miss activation and read-only reporting |
| `design-selected-unslop`, `design-selected-hallmark` | Deference to a selected provider |

Both arms ran zero model repetitions. Claude Code reported no authenticated session. Codex had alpha.16 installed and the task excluded installs and refreshes. There are no case scores, token ratios or independent grader results for alpha.17.

Budget 42 agent runs per host for the seven added cases and 192 for all 32 cases, using three installed-plugin and three no-plugin repeats per case. Earlier local runs suggest a rough allowance of 3.2–6.3 million total tokens per host for these seven cases before judge calls. Actual quota will depend on the host, model, caching and tool use. The D-3 gate still requires matched prompts and permissions, independent trace and outcome review, and per-case token medians and ranges. Apply the 10% budget to Small and near-miss controls and cases with unchanged quality. [Rollout thresholds](maintenance.md#evaluation-targets)
