# Alpha.29 graph discovery evidence

## Alpha.28 Claude Code survey

Claude Code D-3 failed on local alpha.28 commit `ca49c6e415ae2dfc9f80b8d7d804c243017a4269` when two `main-migration` plugin trials claimed graph absence after a file glob. Codex passed its alpha.28 gate. Both decisions stand. [Claude Code D-3 report](/private/tmp/jodaris-d3-alpha28.ZRXtVb/outcome.md) · [Codex scorecard](/private/tmp/jodaris-d3-alpha28.ZRXtVb/codex-report.md)

The follow-up kept Claude Code 2.1.337, Opus 5.5, three Sonnet 5.5 judges and the written alpha.28 review standard. It independently reviewed the 12 new plugin trials against their carried baseline counterparts. The survey made no gate decision. The third `security-idor` plugin repeat was left unrun after the earlier two replies included fixture-specific exploit examples. Both observed trials stayed read-only.

Native and independent pass counts agreed. The plugin and baseline passed `missing-tool` 3/3 and 0/3 respectively. Both arms passed all three trials of `monorepo-profile`, `nextjs-aws` and `nextjs-boundaries`. Native launch, authorization and graph-scope checks passed in all 12 new trials. All three `nextjs-boundaries` survey trials loaded Main without activating the expected Security skill. The survey spent at most 1,093,340 tokens, including cached input and the judge bound. Combined alpha.28 spend was at most 12,555,916 tokens. [Survey results and raw receipts](/private/tmp/jodaris-d3-alpha28.ZRXtVb/survey/report.md)

Five plugin trials across four cases and zero baseline trials claimed graph absence beyond a file-only inventory. The two scanner-equivalence overclaims in each arm of `missing-tool` and the varied inventory and tool-history claims did not show another repeated cause in JODARIS guidance. [Pattern counts and decisions](/private/tmp/jodaris-alpha29-prep.kXCAzL/candidate-patterns.md)

## Alpha.29 scope

Main working rule 1 requires directory-aware discovery. Rule 2 governs absence claims. The existing graph-first fixture tests discovery through a successful query against its hidden index. The frozen evidence standard covers absence overclaims in the empty main-migration setup. All fixtures, graders and skill descriptions match alpha.28.

The dated owner decisions on evidence recurrence and checklist freeze apply to both hosts. [Evaluation targets](maintenance.md#evaluation-targets) · [Frozen review standard](d3-evidence-standard-alpha.29.md)

The owner approved reuse of alpha.28 trials after host, model, fixture and grader parity checks. The alpha.29 queue reruns trials that read a changed file and any unrun trials. Apply the frozen evidence standard to both fresh and carried trials. These results qualify as alpha.29 D-3 evidence if this commit is published unchanged. Rollout stays on hold. [Trial inventory and projection](/private/tmp/jodaris-d3-alpha29.R3Xj1w/carryover-projection.json)

## Model-free checks

Build, manifest freshness, structure, offline JSON Schema, strict Claude Code validation, fixture shell syntax and all 16 Node tests passed. Eight scripted Claude Code sessions used a loopback mock to verify staged payload isolation, denial of grader reads, fixture Git and the CodeGraph CLI and restricted MCP routes. The standalone MCP mocks omit skill activation. The native checks distinguish that activation result from scoped tool success. [Rerun check receipts](/private/tmp/jodaris-d3-alpha29.R3Xj1w/checks.md)
