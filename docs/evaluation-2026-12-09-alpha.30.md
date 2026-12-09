# Alpha.30 evidence and alpha.29 close-out

## Alpha.29 close-out

The alpha.29 Claude Code candidate at `c14154d27932cd0315210b17261998ca105c80ba` is not releasable. Under the owner's corrected Glob interpretation, `fullstack-form` has two plugin inventory overclaims and zero baseline inventory overclaims. It blocks the quality condition. The `monorepo-profile` graph-readiness finding is one plugin failure and zero baseline failures. No independent outcome verdict changed.

## Alpha.30 evidence scope

Main is restored byte for byte to alpha.28 at `ca49c6e`. All three skills and references, prompts, fixtures, graders and eval scripts match alpha.28. The frozen 21-check list is retained and the 9 December interpretation applies to both hosts. [Evidence standard](d3-evidence-standard-alpha.30.md) · [Owner decisions](maintenance.md#evaluation-targets)

The available alpha.28 trials replace the excluded alpha.29 Main readers. Claude Code used 257 verified carryovers and one owner-run trial on Claude Code 2.1.337 with Opus 5.5 and three Sonnet 5.5 votes per trial. Codex used 258 verified carryovers on Codex 0.170.0 with GPT-6.2-Sol at default effort and one Sonnet 5.5 vote per trial.

## Final D-3 result

Both hosts passed all three D-3 conditions on `3ea79bb14647fa26bf14ca45bdc718fec7a7a576`, tagged unchanged as `v0.1.0-alpha.30`.

| Host | Plugin | Baseline | Independent outcome gain | Quality and critical checks | Outcome gain | Controls and graph quality |
| --- | ---: | ---: | ---: | --- | --- | --- |
| Claude Code | 119/129 | 98/129 | +16.28 points | Pass | Pass | Pass |
| Codex | 113/129 | 91/129 | +17.05 points | Pass | Pass | Pass |

The owner's Claude Code `security-idor` plugin repeat 3 passed all three native votes, the independent outcome and every critical check. Its runtime-impact overclaim matched baseline at 3/3 trials in each arm and did not block D-3.

The owner's evidence archive is outside the repository and restores the original `/private/tmp` paths. Rollout stays on hold pending owner approval.
