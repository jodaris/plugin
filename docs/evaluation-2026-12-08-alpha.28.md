# Alpha.28 delegation authorization

## Alpha.27 D-3 results

Claude Code 2.1.337 passed D-3 on `5498a02e1141f61356026b258e677d0d6b654728` with Opus 5.5, three Sonnet 5.5 votes per trial and independent review. The 258 results include 48 fresh trials and 210 audited carryovers. Independent review passed 126/129 plugin trials and 99/129 baseline trials. [Claude Code scorecard](/private/tmp/jodaris-d3-alpha27-design.qHiA78/scorecard.md)

Codex CLI 0.170.0 used GPT-6.2-Sol at default `low` effort and one Sonnet 5.5 vote per trial. The run stopped at 241 of 258 after `nextjs-aws` plugin repeat 1 started an unauthorized reviewer. Native logs also showed an earlier reviewer launch in `secure-generation` plugin repeat 1. Both launches followed a Security skill read. The reviewer cycles brought total usage to 18,237,518 tokens including cache and judges. Independent outcomes passed in 105/121 plugin and 82/120 baseline trials. [Codex report](/private/tmp/jodaris-d3-alpha27-codex.T5xnmZ/installed-v3-d3/run-report.md)

## Alpha.28 checks and rerun sizing

Main's Deep tier calls for the current agent's own challenge pass. Security and the ownership reference require an explicit user or project delegation request before starting another agent. The current agent otherwise performs a distinct challenge pass and reports limited independence. The authorization checker flags launches from structured Claude Code or Codex events. Rechecking the two archived Codex traces failed authorization without calling a model. [Authorization procedure](maintenance.md#delegation-trace-check)

The trace inventory found 201 Claude Code and 186 Codex trials without an observed read of a changed payload file. The owner approved reusing those trials once host versions, model IDs, fixtures and grader hashes match. The planned evaluation combines those trials with 57 affected Claude Code trials and 72 affected or previously unrun Codex trials. The projected spend including judges is 7.38M and 5.48M tokens, respectively. The alpha.27 gate results remain historical. The combined evidence applies only if the amended commit is pushed and tagged unchanged. Rollout stays on hold. [Trial lists and assumptions](/private/tmp/jodaris-alpha28-carryover.yWvvgY/report.md)
