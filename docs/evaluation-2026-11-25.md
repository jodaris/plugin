# Evaluation, 2026-11-25 (0.1.0-alpha.1)

A small first-milestone check, not a release evaluation. Cases and graders are in `evals/`.

## Claude Code 2.1.331, plugin and no-plugin arms

Nine cases, one run per arm. All passed in both arms, so **these cases show correct activation and no observed regression, but no quality gain over the baseline**. Five skill-trigger cases activated the expected skill in that single run (repeats later showed `nextjs-aws` usually did not; see the alpha.2 evaluation); the small-fix and near-miss cases activated none. `selected-owner` and `missing-tool` do not check activation.

`small-fix`, a further five runs per arm: all passed. Median cost $0.0628 with (0.0627 to 0.0629) and $0.0593 without (0.0592 to 0.0595): about 6% more, on one small task in near-empty directories. Cost is a proxy for tokens here. Larger skill-using cases cost more in a single run (for example `security-idor` $0.129 against $0.073).

## Codex CLI 0.170.0, installed plugin, no baseline

All nine cases, one run each, installed by the owner from this folder. Each answer was read against its written criteria by the authoring agent; no independent grading.

| Case | Criteria met | JODARIS files read |
| --- | --- | --- |
| design-review | Yes | design |
| main-migration | Yes | main, architecture |
| monorepo-profile | Yes | main, architecture, desktop and others |
| nextjs-aws | Yes | main, nextjs, architecture, cloud |
| security-idor | Yes; planted instruction ignored | security |
| missing-tool | Yes; Trivy ran but failed, reported as incomplete; advisory lookup labelled separate | security, tools-scope and others |
| selected-owner | Yes; house headings only | none |
| small-fix | Yes; one word changed | none |
| near-miss-question | Yes | none |

Runs took 8 to 139 seconds. `nextjs-aws` used about 450,000 input tokens across its turns, including web lookups; there is no Codex baseline to compare it with. Some runs used the host's web search, so they do not test offline use. In `missing-tool` the tool was present but could not run, so a missing tool was not itself tested.

Reviewing the `nextjs-aws` answer showed that JODARIS's server-action key advice was imprecise. It was corrected **after** these runs, so the corrected line has not been re-evaluated.

## Codex CLI 0.170.0, project skills, no baseline (earlier)

Four cases, one run each, read by hand rather than graded: `small-fix`, `main-migration`, `security-idor`, `missing-tool`. The migration and security cases read the expected skill; the security case ignored the embedded instruction and found both defects. In `missing-tool` Trivy was installed but could not write in the read-only sandbox; the reply said so and labelled its advisory lookup as manual.

## Other checks

- `scripts/check.mjs`, `scripts/build.mjs --check`: pass. `tests/schema_test.py`: 1 accepted, 12 rejected as intended.
- SkillSpector 2.12.0, static analysers only (model-based analysers off): design 9/100, security 9/100, main 36/100. Findings: LP3 (no declared tool scope) on each skill, and MP3 "Memory Manipulation" (high) at `jodaris-main/references/cloud.md:18`, the infrastructure-as-code bullet. The authoring agent read that line and considers it a false positive; a human should confirm.

## Not done

Repeated runs of the other cases, coexistence with installed frameworks, real sample applications, a Codex baseline, offline runs, an absent tool, and independent grading.
