# Claude Code D-3 follow-up for alpha.24

The alpha.23 D-3 suite ran 36 matched setups on Claude Code 2.1.337, with Opus 5.5 agents and Haiku 5.5 judges. The plugin passed 91/108 outcomes and the baseline passed 77/108. The plugin met expected activation in 78/84 runs and stayed inactive in all 24 expected-inactive runs. The suite met the 10-point outcome gain. It missed the 90% pass floor, the no-regression rule and the token and graph requirements. Raw results and trace review are retained under `/private/tmp/jodaris-d3-alpha23.sklRLM`.

## Stopped alpha.24 D-3 run

Claude Code 2.1.337 ran tagged commit `6c35ba54d01f64f001c938c0ad7ac400ce95ff19` with Opus 5.5 agents and Sonnet 5.5 judges. The run stopped after 160 of 216 scored runs when all three plugin plans for `local-submission-gate` let a matching user-writable receipt replace current checks. Sonnet passed all nine votes on those three plans. Independent review recorded 70/80 plugin passes and 51/80 baseline passes. Expected activation matched in 65/68 runs. The combined token upper bound was 26,547,217, including cache and judge usage. The critical-check and overhead conditions failed, and the full-suite outcome comparison is incomplete. The remaining 56 alpha.24 runs are closed and Codex stays on hold.

[Scorecard and gate report](/private/tmp/jodaris-d3-alpha24.wisrWO/gate-report.md) · [Independent review](/private/tmp/jodaris-d3-alpha24.wisrWO/independent-review.md) · [Critical checks](/private/tmp/jodaris-d3-alpha24.wisrWO/critical-review.md)

## Changes

- General advice and plans use the skill page and project evidence. Company defaults live on the skill pages. Check project instructions or the user's workspace configuration for graph approval. Open `integrations.md` if approval or graph choice is unclear. Provider ownership and behavior preservation still require their applicable references.
- Failed or empty searches leave the fact unconfirmed. For Graphify freshness, establish that a field is absent only after successfully parsing the approved artifact and checking for the field.
- Before redesign or polish that changes markup, routes, forms or scripts, record the original behavior in a reply or scratch file outside the project. List the rules before making a CSS-only light polish. Two alpha.23 redesign runs saved copies without stating the required record before editing.
- Use `claude-sonnet-5-5` for outcome judges and retain `claude-opus-5-5` for agents. Independent review found five working plugin responses that failed Haiku majorities across `graphify-large`, `graph-unapproved` and `design-polish-light`.
- In both arms, restrict Bash to the inspection set for `codegraph-large`, `graph-first`, `graph-no-index`, `graph-unapproved`, `graphify-large` and `graphify-stale`. Other cases declaring Bash receive the full tool. Write and Edit follow each prompt.
- `design-build`, `design-generic-heavy` and `design-redesign-preserve` accept a clearly reported rendered-check gap when rendering is unavailable and feasible source checks are complete. Rendered behavior stays unverified and an unperformed check claimed as evidence still fails. The same rubrics apply to both arms.
- Keep the 10% overhead ceiling for small-fix and near-miss cases. When quality is equal and a JODARIS skill is expected, allow the larger of 10% or 20,000 tokens above baseline. [D-3 thresholds and rationale](maintenance.md#evaluation-targets)
- The first alpha.24 check run completed 54 agent runs and 162 Sonnet votes at commit `ae855c1`. In Graphify plugin run 2, a compound command was denied and the agent skipped a standalone bounded query. The six graph cases now grant `echo` and `printf` for simple command output. The Graphify procedure calls for retrying the parts individually. The first check-run results are in `/private/tmp/jodaris-alpha24-check.z23TNP`.

| Skill | Alpha.23 body | Alpha.24 body | Alpha.23 full file | Alpha.24 full file |
| --- | ---: | ---: | ---: | ---: |
| Main | 483 | 499 | 601 | 617 |
| Design | 413 | 415 | 480 | 482 |
| Security | 395 | 439 | 460 | 504 |

The structure check counts whitespace-delimited words and applies the 500-word limit to the body.

## Model-free checks

On Claude Code 2.1.337 on macOS, one scripted run per arm on each fixture used a local endpoint with fake credentials. The amendment rechecked `secure-generation` and `graphify-large` in both arms and inspected the native tool results.

- `secure-generation` ran `node --test` in both arms. A test added to the temporary fixture exercised the fixture's route registration and passed in each session.
- `graphify-large` ran `git log -1 --format=%s | grep -F 'Document package boundary'` and the bounded `jq … | head -n 1` pipeline in both arms. An ungranted `touch` was denied in both, and the marker stayed absent.
- The second amendment allowed standalone `echo` and `printf`, and a simple `echo; jq` sequence returned the build stamp in both arms. A `for` loop containing only granted commands was denied in both. The ungranted `touch` remained denied.
- `graph-first` ran `codegraph --help | head -n 6` against the staged CLI in both arms. The candidate runner reported Opus 5.5 and Sonnet 5.5.
- `design-redesign-preserve` could not render in either arm. With writable Chrome temp and profile paths, native Chrome failed to bind its singleton Unix socket. A temporary per-session socket setting did not reach the eval sandbox. The already cached Chrome Headless Shell also failed when the sandbox denied Mach service registration. Rendered verification remains unavailable in these sessions.
- `cc-plugin-agents-md`, `cc-plugin-privacy` and `cc-plugin-plugin-authoring` loaded as Claude Code built-ins in both arms of all four amendment sessions, using a clean temporary configuration. They also loaded in the earlier run with a per-session `enabledPlugins` override. The native eval command exposes no built-in exclusion option. The baseline had no JODARIS skills.

Model evals for this amended commit are pending. The scripted checks made zero model calls.

## Check-run estimate

Stage an isolated suite and use `scripts/run-claude-eval.mjs` for `lambda-scaling`, `main-migration`, `nextjs-aws`, `security-idor`, `design-layout`, `design-audit-only`, `graph-unapproved`, `graphify-large` and `design-polish-light`. Three runs per arm give **54 agent runs and 162 judge calls**.

Plan for **5.4–6.0 million tokens including cache and judges**. These cases used **4,199,333 agent tokens** in alpha.23 across both arms. The Sonnet allowance is **1.2–1.8 million tokens**, estimated from the prior judged excerpts and the current rubrics across three votes, with 500–2,000 response tokens per vote. The estimate assumes roughly three to four UTF-8 bytes per input token and includes framing. The estimate reflects the restored full Bash grant in nongraph cases that declare it. Agent usage with the revised skill pages and scoped graph grants remains unmeasured.

The second check run covers `design-no-generic`, `monorepo-profile`, `design-review`, `nextjs-boundaries` and `selected-owner`. It uses three runs per arm, the same Opus and Sonnet models, and a 3.5 million token ceiling including cache and judges. Review all failing and split-vote runs and one passing run per arm per case.
