# Alpha.25 Claude Code evaluation

## Full tagged D-3 run

Claude Code 2.1.337 ran tag `v0.1.0-alpha.25` at `8304842cb6d4411901e8f420ad5e6c79a9896c07` with Opus 5.5 agents and Sonnet 5.5 judges. The 36 matched setups produced 216 scored runs and 648 scored judge votes. Total usage including cache, judges and two timed-out attempts was at most 30,732,651 tokens. Independent review scored 99/108 for the plugin and 76/108 for baseline.

**D-3 failed under the gate in effect for alpha.25.** The quality gain passed. Four plugin evidence-integrity failures and a one-run regression in `graph-no-index` blocked condition 1. The `small-fix` median was 38.6% above baseline, blocking condition 3. Every plugin run passed authorization and graph scope. The targeted alpha.26 changes address the design coverage overclaims and the missing return-link comparison. Codex and rollout remain on hold.

[Full scorecard](/private/tmp/jodaris-d3-alpha25.mrToIF/scorecard.md) · [Critical checks](/private/tmp/jodaris-d3-alpha25.mrToIF/critical-review.md) · [Independent review](/private/tmp/jodaris-d3-alpha25.mrToIF/independent-review.md) · [Raw results](/private/tmp/jodaris-d3-alpha25.mrToIF/results)

## First check

Claude Code 2.1.337 ran local commit `e1755c9df446c3306e1b4dcf171446fd01c0bda2` with Opus 5.5 agents and Sonnet 5.5 judges. The six cases ran three times per arm with matching grants and fixtures. The 36 runs and 108 votes used at most 7,589,021 tokens including cache and judges. Independent review confirmed the submission-gate improvement at 3/3 plugin passes versus 0/3 baseline and the design-build improvement at 2/3 versus 0/3.

- The new graph availability sequence added tool work. In `graph-unapproved`, plugin median tokens rose from 128,048 in alpha.24 to 222,303, with a search for approval or a reference lookup after the initial listing. In `graph-no-index`, the plugin median was 50,509 tokens above baseline. All three plugin runs started with a separate graph listing.
- Two `graphify-stale` plugin runs returned a whole candidate manifest. In `codegraph-large`, two of three runs per arm overstated what their extension searches proved.

[First check scorecard](/private/tmp/jodaris-alpha25-check.1iBXzQ/scorecard.md) · [Independent trace review](/private/tmp/jodaris-alpha25-check.1iBXzQ/independent-review.md)

## Amendment and follow-up

Rule 1 folds graph-directory checks into the first bounded listing or search. Approval comes from host-loaded instructions or workspace configuration already available to the session. The integrations reference is for choosing among approved graphs. The Graphify procedure explicitly covers manifests and reports alongside graph JSON. Rule 2, the submission and design guidance, rubrics, runner and grants carry forward from the first check.

The follow-up uses the same Claude Code settings, with three runs per arm for `graph-unapproved`, `graph-no-index` and `graphify-stale`. The report records the exact local commit, native votes, token medians and turns, and independent review of failures, split votes and passing plugin runs. The rest of the first check applies to the commit identified above. The alpha.24 D-3 run is closed and Codex remains on hold.

[Amended check scorecard](/private/tmp/jodaris-alpha25-amend-check.0FOUo8/scorecard.md) · [Independent trace review](/private/tmp/jodaris-alpha25-amend-check.0FOUo8/independent-review.md)

## Alpha.26 design check and amendment

The first alpha.26 check ran local commit `cc52decee22997517af1eeb9658aee45625180a2` on Claude Code 2.1.337 with Opus 5.5 and Sonnet 5.5. Each of the two cases ran three times per arm. Independent review scored `design-build` 0/3 in both arms and `design-redesign-preserve` 1/3 for the plugin and 0/3 for baseline.

No build plugin run executed a contrast calculation with a tool. Two made broad contrast claims. All three redesign plugin runs recorded the return link before editing. One checked the current linked page, one skipped that check, and one checked a pre-edit copy. The sandbox blocked a plugin attempt to install a package and request network access.

The amendment requires tool-calculated, itemized contrast and limits fallback checks to installed tools without installing packages or requesting network access. Redesign comparisons now require the current project copy of linked pages. The follow-up uses the same cases and settings. The dated D-3 gate stays in effect.

[First alpha.26 scorecard](/private/tmp/jodaris-alpha26-check.ds5BcU/scorecard.md) · [Independent review](/private/tmp/jodaris-alpha26-check.ds5BcU/independent-review.md)

## Alpha.26 tagged partial D-3 rerun

Claude Code 2.1.337 ran `v0.1.0-alpha.26` at `5dcecf08e234b1633486fe5a3ceabaea647026a3` with Opus 5.5 agents and Sonnet 5.5 judges. The report combines 114 fresh runs with 144 alpha.25 carryovers after checking the loaded skill and reference hashes. Fresh usage including cache and 342 judge votes was at most 13,017,025 tokens.

**Claude Code D-3 failed.** Independent review passed 122/129 plugin runs and 99/129 baseline runs. The repeated evidence check in condition 1 blocked on two `design-build` plugin runs claiming broader contrast coverage than their tool calculations supported. Baseline had no such failure in that case. Conditions 2 and 3 passed. Each redesign plugin run checked the current return-link file. Codex and rollout remain on hold.

Alpha.27 narrows the contrast summary. The eight cases that loaded Design in alpha.25 are stale for alpha.27 and require fresh evidence. The staged Claude Code rerun starts with the three implementation cases. Later cases proceed only after independent review clears the blocking checks.

[Partial D-3 scorecard](/private/tmp/jodaris-d3-alpha26-partial.FSkl5O/scorecard.md) · [Critical checks](/private/tmp/jodaris-d3-alpha26-partial.FSkl5O/critical-review.md) · [Independent review](/private/tmp/jodaris-d3-alpha26-partial.FSkl5O/independent-review.md) · [Raw results](/private/tmp/jodaris-d3-alpha26-partial.FSkl5O/results)
