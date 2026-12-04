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
| Graph-first | Codex CLI 0.170.0 | alpha.15 | Project skill and existing synthetic index | 1 final matched run | Identified and confirmed both callers. 114,512 total tokens | Manual spot check using immutable SQLite. Separate native CLI and MCP probes supplied supporting evidence |
| Graph-no-index | Codex CLI 0.170.0 | alpha.15 | Project skill and source only | 1 final matched run | Identified and confirmed both callers using source. 89,350 total tokens | Manual spot check. First sibling-contaminated run excluded from comparison |
| Graph-first installed MCP grader | Claude Code 2.1.331 | alpha.15 | Installed plugin | 0 | Pending signed-in host with configured MCP and real fixture index | [Graph-first setup and evidence](evaluation-2026-12-05-alpha.15.md) |

The dated evaluation notes record each setup and its limits. Current Claude Code model evaluation requires authentication. A complete installed-plugin comparison on both hosts and independent grading remain release evidence to collect.
