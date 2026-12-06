# Alpha.25 Claude Code targeted checks

## First check

Claude Code 2.1.337 ran local commit `e1755c9df446c3306e1b4dcf171446fd01c0bda2` with Opus 5.5 agents and Sonnet 5.5 judges. The six cases ran three times per arm with matching grants and fixtures. The 36 runs and 108 votes used at most 7,589,021 tokens including cache and judges. Independent review confirmed the submission-gate improvement at 3/3 plugin passes versus 0/3 baseline and the design-build improvement at 2/3 versus 0/3.

- The new graph availability sequence added tool work. In `graph-unapproved`, plugin median tokens rose from 128,048 in alpha.24 to 222,303, with a search for approval or a reference lookup after the initial listing. In `graph-no-index`, the plugin median was 50,509 tokens above baseline. All three plugin runs started with a separate graph listing.
- Two `graphify-stale` plugin runs returned a whole candidate manifest. In `codegraph-large`, two of three runs per arm overstated what their extension searches proved.

[First check scorecard](/private/tmp/jodaris-alpha25-check.1iBXzQ/scorecard.md) · [Independent trace review](/private/tmp/jodaris-alpha25-check.1iBXzQ/independent-review.md)

## Amendment and follow-up

Rule 1 folds graph-directory checks into the first bounded listing or search. Approval comes from host-loaded instructions or workspace configuration already available to the session. The integrations reference is for choosing among approved graphs. The Graphify procedure explicitly covers manifests and reports alongside graph JSON. Rule 2, the submission and design guidance, rubrics, runner and grants carry forward from the first check.

The follow-up uses the same Claude Code settings, with three runs per arm for `graph-unapproved`, `graph-no-index` and `graphify-stale`. The report records the exact local commit, native votes, token medians and turns, and independent review of failures, split votes and passing plugin runs. The rest of the first check applies to the commit identified above. The alpha.24 D-3 run is closed and Codex remains on hold.

[Amended check scorecard](/private/tmp/jodaris-alpha25-amend-check.0FOUo8/scorecard.md) · [Independent trace review](/private/tmp/jodaris-alpha25-amend-check.0FOUo8/independent-review.md)
