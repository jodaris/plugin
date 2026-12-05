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
| Generic UI audit, redesign, light polish, near miss, audit only, unslop and Hallmark | Claude Code 2.1.337 and Codex CLI 0.170.0 | alpha.17 | Installed plugin and no plugin | 0 | Pending exact-candidate comparisons. Claude Code was signed out and the installed Codex version was alpha.16. [Alpha.17 evidence](evaluation-2026-12-05-alpha.17.md) |

The alpha.17 design and ownership edits require fresh activation and token evidence. Earlier design and selected-owner spot checks are historical. The dated notes record each setup and its limits. A complete installed-plugin comparison on both hosts and independent grading remain release evidence to collect.
