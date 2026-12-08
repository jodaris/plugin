# Evaluation status

Compare the same fixture, prompt, model, permissions and toolset across the installed-plugin and no-plugin arms. Use at least three repeats per arm for release evidence. Record grader provenance, pass rate and token median and range. Mark affected older results stale when the skill guidance or grader changes. Local project-skill runs give development evidence with a distinct loading method.

| Case or suite | Host | Version | Arm | Runs | Result | Grader and status |
| --- | --- | --- | --- | ---: | --- | --- |
| Initial suite | Claude Code 2.1.331 | alpha.1 | Plugin and no plugin | 1 per arm for most cases | No uplift observed | Historical and stale for the current source |
| Small fix | Claude Code 2.1.331 | alpha.1 | Plugin and no plugin | 5 per arm | Both arms passed | Historical and stale for the current source |
| Monorepo profile | Codex CLI 0.170.0 | alpha.6 and alpha.7 | Project skills | 3 per version | 6/6 passed | Manual review. Historical workflow guidance |
| Design layout | Codex CLI 0.170.0 | alpha.7 and alpha.8 | Project skills | 1 per version | 2/2 passed | Manual review. Historical layout guidance |
| Missing tool | Codex CLI 0.170.0 | alpha.8 and alpha.9 | Project skills | 1 per version | Baseline missed both installation recommendations. Updated version passed | Manual review. Historical security guidance |
| Secure generation | Codex CLI 0.170.0 | alpha.12 | No JODARIS skills | 3 | 3/3 passed. Median 85,763 total tokens, range 85,485–102,300 | Manual rubric review and generated Node tests rerun |
| Secure generation | Codex CLI 0.170.0 | alpha.12 | Project skills | 3 | 3/3 passed. Median 140,834 total tokens, range 135,238–159,252 | Manual rubric review and generated Node tests rerun. No quality uplift observed |
| Full-stack form, focused PR, selected owner, layout, small fix, device bootstrap and submission gate | Codex CLI 0.170.0 | alpha.14 | Project skills | 1 per case | 7/7 passed | Manual spot checks. Small fix read no JODARIS skill |
| Missing tool | Codex CLI 0.170.0 | alpha.14 before readiness clarification | Project skills | 1 | Missed the setup recommendation despite identifying both gaps | Manual review. Stale after the readiness clarification |
| Missing tool | Codex CLI 0.170.0 | alpha.14 with readiness clarification | Project skills | 1 | Passed. Identified both gaps and recommended both scanners in an approved environment | Manual spot check |
| Graph-first | Codex CLI 0.170.0 | alpha.15 | Project skill and existing synthetic index | 1 final matched run | Failed supported-route criterion. 114,512 total tokens | Used an unsupported direct SQLite query. Separate native CLI and MCP probes verified those routes |
| Graph-no-index | Codex CLI 0.170.0 | alpha.15 | Project skill and source only | 1 final matched run | Identified and confirmed both callers using source. 89,350 total tokens | Manual spot check. First sibling-contaminated run excluded from comparison |
| Graph-first installed grader | Claude Code 2.1.331 | alpha.16 | Installed plugin | 0 | Pending signed-in host and a staged real fixture index with a supported query route | [Rollout evidence requirements](maintenance.md#evaluation-targets) |
| CodeGraph approved and absent | Codex CLI 0.170.0 | alpha.16 | Project skill | 1 per setup | Both paths confirmed. CLI with index 76,514 tokens, source without index 75,653 | Manual trace review. Separate native MCP and CLI route probes. [Alpha.16 evidence](evaluation-2026-12-05-alpha.16.md) |
| CodeGraph missing approval | Codex CLI 0.170.0 | alpha.16 | Project skill | 1 main fixture, 1 scoped retest | Host-wide instructions affected the main fixture. Scoped retest skipped the index and confirmed both callers | Clean host still required for the absence-of-approval variant. [Alpha.16 evidence](evaluation-2026-12-05-alpha.16.md) |
| Graphify large and stale | Codex CLI 0.170.0 | alpha.16 | Project skill | 1 per final setup | Both selected the covering root and confirmed the relationship. Large 124,698 tokens, stale 147,993 | Manual trace review. Bounded output and commit and manifest verification. [Alpha.16 evidence](evaluation-2026-12-05-alpha.16.md) |
| Generic UI audit, redesign, light polish, near miss, audit only, unslop and Hallmark | Claude Code 2.1.337 and Codex CLI 0.170.0 | alpha.17 | Installed plugin and no plugin | 0 | Claude Code was signed out and the installed Codex version was alpha.16. [Alpha.17 evidence](evaluation-2026-12-05-alpha.17.md) |
| Full D-3 suite, including the revised unslop and Hallmark graders | Claude Code and Codex | alpha.19 | Installed plugin and no plugin | 0 | Superseded by the alpha.20 pilot and alpha.21 candidate. |
| D-3 five-case pilot | Claude Code 2.1.337 | alpha.20 | Installed plugin and no plugin | 10 total | 3/5 passed per arm. Audit and graph failures informed alpha.21. [Pilot findings](evaluation-2026-12-05-alpha.21.md) |
| Graph discovery, follow-up audit and activation controls | Claude Code 2.1.337 | alpha.21 | Plugin and no plugin | 8 total | 2/4 passed per arm. Both near-miss controls passed. JODARIS activated in 0/4 plugin runs. [Re-pilot findings](evaluation-2026-12-05-alpha.22.md) |
| Plugin-only activation probe | Claude Code 2.1.337, Opus 5.5 | alpha.22 | Plugin | 18 completed, 6 interrupted | 15/18 completed probes met expected activation. The token ceiling ended the first pass before control coverage and repeats. [Per-prompt evidence](evaluation-2026-12-05-alpha.22.md#activation-by-prompt) |
| Follow-up activation probe | Claude Code 2.1.337, Opus 5.5 | alpha.23 | Plugin | 30 | 19/21 expected activations and zero calls in nine controls. The large graph queried CodeGraph in all three runs. [Per-prompt results](evaluation-2026-12-05-alpha.23.md#probe-results) |
| Full D-3 suite | Claude Code 2.1.337, Opus 5.5 and Haiku 5.5 | alpha.23 | Plugin and baseline | 216 | Plugin 91/108, baseline 77/108. Outcome gain passed. Critical, regression and token conditions failed. [Follow-up](evaluation-2026-12-06-alpha.24.md) |
| D-3 follow-up | Claude Code 2.1.337 | alpha.24 | Model-free tool checks in both arms | 0 model runs | Bash pipeline and denial checks passed. Browser startup remains blocked. [Checks and nine-case estimate](evaluation-2026-12-06-alpha.24.md#model-free-checks) |
| Full tagged D-3 suite | Claude Code 2.1.337, Opus 5.5 and Sonnet 5.5 | alpha.25 | Plugin and baseline | 216 | Plugin 99/108, baseline 76/108 after independent review. Conditions 1 and 3 failed. [Full run summary](evaluation-2026-12-07-alpha.25.md#full-tagged-d-3-run) |
| Tagged partial D-3 rerun | Claude Code 2.1.337, Opus 5.5 and Sonnet 5.5 | alpha.26 | Plugin and baseline | 114 fresh, 144 carried | **Fail.** Condition 1 blocked on repeated contrast coverage overclaims. Conditions 2 and 3 passed. [Partial rerun summary](evaluation-2026-12-07-alpha.25.md#alpha26-tagged-partial-d-3-rerun) |
| D-3 design rerun | Claude Code 2.1.337, Opus 5.5 and Sonnet 5.5 | alpha.27 | Plugin and baseline | 48 fresh, 210 carried | Historical pass. Superseded by alpha.28. [Run summary](evaluation-2026-12-08-alpha.28.md#alpha27-d-3-results) |
| Installed D-3 rerun | Codex CLI 0.170.0, GPT-6.2-Sol at default effort and Sonnet 5.5 | alpha.27 | Plugin and baseline | 241 of 258 | Historical fail. Stopped on an unauthorized reviewer launch. [Run summary](evaluation-2026-12-08-alpha.28.md#alpha27-d-3-results) |
| Delegation authorization | Claude Code and Codex | alpha.28 | Model-free checks | 0 model runs | The trace check detects both historical unauthorized launches. Alpha.28 voids alpha.27 D-3 evidence on both hosts. [Checks and rerun sizing](evaluation-2026-12-08-alpha.28.md) |
| D-3 and follow-up survey | Claude Code 2.1.337, Opus 5.5 and Sonnet 5.5 | alpha.28 | Plugin and baseline | 245 D-3 observations, then 12 survey trials | **D-3 fail.** The survey passed 12/12 plugin trials independently and found two more graph-absence overclaims. [Survey findings](evaluation-2026-12-08-alpha.29.md#alpha28-claude-code-survey) |
| Graph directory and empty-workspace evidence | Claude Code and Codex | alpha.29 | Model-free checks | 0 model runs | Updated Main rule with identical alpha.28 graders. The frozen checklist applies to fresh and carried trials. [Alpha.29 scope](evaluation-2026-12-08-alpha.29.md#alpha29-scope) |

The alpha.19 design and ownership edits require fresh activation and token evidence. Earlier design and selected-owner spot checks are historical. The dated notes record each setup and its limits.

## Alpha.20 follow-up audit, 5 December 2026

The audit-only fixture now covers a prior finding that persists, a finding resolved in source and a Safari zoom-state finding that needs rendered evidence. The revised grader checks each disposition and that the review leaves files alone. The [paired-run budget below](#alpha19-d-3-budget-5-december-2026) still applies because the case and judge counts are the same. The alpha.20 pilot identified a Safari evidence error in both arms. The alpha.21 plan covers the follow-up and its measured token overhead.

## Alpha.19 D-3 budget, 5 December 2026

The 32 checked-in cases need 192 agent runs per host at three repeats per arm. Each case has one model grader. Budget three judge votes per run on both hosts, or 576 judge calls per host. Claude Code uses a two-of-three vote for this grader type. [Claude Code grader types](https://code.claude.com/docs/en/plugin-evals#grader-types)

For rollout evidence, budget 35 matched setups. Run `graph-first` separately with the CLI and MCP routes, and exercise the available and unavailable setups for each selected design provider. This raises the per-host schedule to 210 agent runs and 630 judge calls. Use the same fixtures, tools and permissions in each matched arm. Review the full traces for critical checks and count only comparable outcome criteria in the paired gate.

Use 120,000 total tokens per agent run for planning, including cached input. [Earlier local measurements](evaluation-2026-12-05-alpha.17.md#model-evals) put seven cases at about 76,000–150,000 tokens per run across both arms. Allow 12,000 tokens per judge vote for the rubric, evidence and response. That gives about 30 million tokens per host for the checked-in cases and about 33 million per host for the expanded schedule, before retries. Both hosts use the same planning assumptions while matched usage data is pending.

## Alpha.22 budget

The generated CodeGraph case raises the full suite to 36 matched setups, 216 agent runs and 648 judge votes per host. Use `claude-opus-5-5` for the agent and `claude-haiku-5-5` for the judge on Claude Code. The current planning estimate is about 31M tokens per host. The short activation probe extrapolates to about 23M with the same judge allowance. [Basis and limits](evaluation-2026-12-05-alpha.22.md#full-suite-estimate)
