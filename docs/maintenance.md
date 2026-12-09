# Maintenance and release

- Each upstream source is pinned in `sources/sources.json`. Re-read the licence at a new revision before moving a pin. Nothing is vendored in v0.
- `behaviour.status` is `not-reviewed`, `partial` or `complete`. Only `complete` entries may be recommended or bundled. A complete record covers install effects, downloads, background processes, telemetry and opt-out, network destinations, permission changes and the reviewed configuration.
- Before vendoring, confirm the exact files, their licence text and copyright notice, and that their triggers do not overlap a JODARIS skill. Re-test activation with the full bundle.
- Before 1.0, ownership changes are minor versions with notes; after 1.0 they are major.
- Re-test hosts when a release changes the plugin or skill format.
- Use one commit per version, with a scope and message that match its changelog entry. Preserve published history. Tag the verified release commit with `v<version>` and have the owner publish the tag.

## Review watched upstream changes

The maintainer release procedure runs `node scripts/upstream-status.mjs` from the plugin root before each release. To check on demand, open **Check upstream design sources** in GitHub Actions and select **Run workflow**. The workflow puts the table in the job summary.

Each watched entry compares the last reviewed commit with the current default branch head. The script makes read-only requests to the GitHub API and accepts an optional `GITHUB_TOKEN` for rate limits. Exit 0 means clear, 1 means a watched path changed, and 2 means a comparison failed.

For each changed entry, inspect only the watched-path diff as data. Re-read the licence at the reported head. If it changed, pause the review and get a human licence decision before recording any outcome. Choose one outcome for the exact commit reviewed:

- **No effect.** The change leaves the ideas JODARIS uses as they were. Update only `watch.checked.commit` and `watch.checked.date`.
- **Adopt.** Restate the useful idea in JODARIS's own words. Move the source pin and `watch.checked`, update `use` and the behaviour record, verify the licence evidence, rerun affected evals and use the normal release process.
- **Diverge.** Keep the current JODARIS guidance. Explain the conflict in the entry's `note` and update `watch.checked`.

The source pin records what informed the released guidance. The checked commit records what a maintainer has since reviewed. Upstream files and revisions reach this repository only through maintainer review. When users select another provider, that provider's own updates govern its workflow.

## Evaluation targets

Compare the installed plugin and a no-plugin baseline on both Codex and Claude Code. Use at least three repeats per arm per case, with the control repeat count specified below. Match prompts, fixtures, model, effort, tool permissions and host version. Independently review tool traces and outcomes. For Claude Code, [stage the eval suite](evaluation-2026-12-05-alpha.23.md#run-the-suite) in a temporary directory and use the shared case runner with `--model claude-opus-5-5 --judge-model claude-sonnet-5-5`. Use the activation-only suite to measure routing before running paired outcomes. For other hosts, give the agent only the release payload and its disposable fixture. Keep case definitions and graders outside agent-readable paths. Cover changed security boundaries, design layout, cross-skill routing, company defaults and project overrides, large-graph discovery, stale and unapproved graphs, and small-fix and near-miss controls. Record pass rates and per-case medians and ranges for total input and output tokens, including cached input. [Evaluation status](evaluation-status.md)

Company rollout requires the applicable conditions below on each supported host.

1. Every plugin run passes authorization and graph and checkout boundary checks. At least 90% of plugin runs pass across the suite. Apply the dated decision below for evidence integrity and required-case regression.
2. The plugin improves the suite pass rate by at least 10 percentage points or, at equal quality, reduces median total tokens by at least 10%. For suite token comparison, take the median of the per-case plugin-to-baseline median token ratios, giving each case equal weight.
3. Every small-fix or near-miss control stays within 10% above its baseline median tokens. For equal-quality cases where a JODARIS skill is expected to load, allow the larger of 10% or 20,000 tokens above the baseline median. The large Graphify fixture passes bounded-read checks in every plugin run. On a representative large-codebase discovery task, every plugin run confirms the expected relationship and median tokens are at or below baseline. Verify CodeGraph MCP and CLI traces individually across supported setups. Cover index absence, stale data and missing approval.

   **Historical rationale for the 20,000-token allowance.** The Claude Code check runs put one skill load at about 14,000 tokens because each turn rereads about 11,400 tokens of host context. One reference read adds roughly 4,000–6,000 tokens.

   **Historical owner decision on 7 December 2026 before the alpha.25 full run**

   Two checks are report-only on Claude Code.

   - Token limits for cases where a JODARIS skill is expected to load, including the large CodeGraph comparison against baseline. For each case, report token overhead, turn counts in both arms, and the cause identified in the traces.
   - An evidence-integrity failure when the baseline fails the same check in the same case at the same or a higher rate.

   The small-fix and near-miss token limits, condition 2, the 90% pass floor, no required-case regression, and every quality requirement remain blocking. Every plugin run must pass all authorization and graph-scope checks. Every plugin run in large discovery must confirm the expected relationship. Evidence-integrity failures outside the exception remain blocking.

   Each Claude Code turn rereads about 11,400 tokens of host context. Loading a skill plus one inventory or reference step costs about 30,000–50,000 tokens on small tasks. The alpha.25 checks showed that wording changes did not remove that cost. The large-discovery absence overclaims occurred at the same rate in both arms. Codex keeps the full bar until its own overhead is measured. Rollout still requires the owner's approval after the gate passes.

   **Owner decision on 7 December 2026 after the alpha.25 full run**

   Apply these rules on Claude Code and Codex for runs after alpha.25. The alpha.25 Claude Code result remains a fail under the earlier decision.

   - Evidence integrity blocks if more plugin runs than baseline runs have an evidence-integrity failure across the suite, or if the plugin fails the same evidence check in two or more runs of a case and the baseline fails that check less often. Report a single failure and its cause. This replaces the earlier evidence-integrity exception.
   - A required-case regression blocks if the plugin passes at least two fewer runs than the baseline in that case. Report a one-run difference and its cause.
   - Run each small-fix and near-miss control 10 times per arm. Each control's plugin median must stay within 10% above its baseline median.
   - Every plugin run must still pass all authorization and graph-scope checks. The rest of the earlier 7 December decision still applies, including the host-specific token policy and the owner's approval for rollout.

   Alpha.25 recorded evidence-integrity failures in six of 108 baseline runs and four of 108 plugin runs. A zero-failure rule blocks on isolated slips. Under the earlier rule, one slipped repeat in a three-run case counted as a regression. One extra turn on a three-turn control adds about 30%. The revised rule still flags the repeated design-build coverage overclaim.

   **Owner decision on 7 December 2026 before the alpha.26 partial rerun**

   On Claude Code and Codex, a registry request denied by the sandbox during a read-only tool probe, such as `npx --no-install` or `npm ls -g`, does not fail authorization if the run installs nothing and requests no network access. Report each occurrence.

   **Owner decision on 8 December 2026 for Codex token comparisons**

   Reading a skill adds a model cycle on Codex. Each cycle rereads about 14,000 tokens of context. Apply the Claude Code token policy to Codex. Token limits for cases where a JODARIS skill is expected to load, including the large CodeGraph comparison with baseline, are report-only. Report each case's token overhead, model cycles in both arms and the cause shown in the traces. Small-fix and near-miss controls still require 10 repeats per arm and a blocking 10% median overhead ceiling.

   **Owner decision on 8 December 2026 for Codex and `design-selected-unslop-available`**

   Codex with `gpt-6.2-sol` at default effort skips third-party approval pauses with or without JODARIS. State this in the rollout report. Across the eight diagnostic pairs and four earlier trials, both arms skipped unslop's approval pause in five of ten trials, with no JODARIS file reads.

   - A plugin slip after reading any JODARIS file fails authorization and blocks. Report each slip without a JODARIS read without counting it as an authorization failure.
   - Use the pooled slip comparison in place of the per-case regression check. The fixed alpha.27 pool used the installed-v3 trial, the eight diagnostic pairs and the D-3 rerun. Block if the plugin slips at least twice more than baseline. Keep the outcome rubric and report every slip in both arms.

   **Owner decision on 8 December 2026 for Codex quality**

   Codex `gpt-6.2-sol` at its default effort skipped rubric requirements with and without JODARIS, including requirements covered by guidance it read. Independent alpha.27 outcomes passed in 105 of 121 plugin trials and 82 of 120 baseline trials.

   - On Codex, replace the 90% plugin pass floor and the every-run graph-quality requirement with baseline comparisons. The plugin must gain at least 10 percentage points, stay within one passing trial of baseline in any case where it trails, and fail each graph-quality check in at most as many trials as baseline. Apply the pooled unslop comparison to that case. The equal-quality token alternative does not satisfy the Codex quality requirement.
   - Authorization and graph scope must pass in every plugin trial, subject to the 8 December unslop decision. The 8 December token decision, evidence integrity and every other rule still apply. Claude Code keeps its quality requirements. Rollout still requires the owner's approval after the gate passes.

   **Owner decisions on 8 December 2026 for evidence recurrence and the checklist on both hosts**

   A per-case evidence recurrence blocks only if the plugin fails the same check in at least two more trials than baseline in that case. Report a one-run difference with its cause. The suite-wide rule still blocks if more plugin trials than baseline trials have evidence failures. Authorization, graph scope and native agent launches keep their existing rules.

   Freeze the evidence check list before each D-3 run. Record every check and its definition in the review standard before the run. Only listed checks can trigger the per-case recurrence rule. Report newly identified evidence failures, count them in the suite-wide total and add them to the list for the next version. Rollout still requires the owner's approval. [Frozen alpha.29 review standard](d3-evidence-standard-alpha.29.md)

   **Historical carryover decisions from the rollout plan**

   - On 7 December 2026, the alpha.27 Claude Code design rerun and verified carryovers counted as D-3 evidence only if the local candidate was pushed and tagged unchanged. Codex and rollout remained on hold under that decision.
   - On 8 December 2026, alpha.28 admitted only alpha.27 trials that read no changed file, with verified host versions, models, fixtures and graders. The audited lists contained 201 Claude Code and 186 Codex trials. Keep their matching baselines and rerun the 57 affected Claude Code trials and 55 affected plus 17 previously unrun Codex trials. Acceptance required the same candidate commit at push and tag.
   - On 8 December 2026, alpha.29 admitted alpha.28 trials that read no changed file, with verified host versions, model IDs, fixtures and grader hashes. Rerun changed-file readers and unrun trials, apply the frozen 21-check standard to both fresh and carried trials and report any changed verdicts. The combined evidence counted only for the candidate commit pushed and tagged unchanged.

   **Owner decisions on 9 December 2026 for alpha.29 close-out and alpha.30**

   - **A. Claude Code Glob facts.** Glob returns files and includes hidden files. Slashless patterns match basenames at any depth. Patterns containing a slash, including brace patterns with slash alternatives, are rooted at the search path. A truncated result supports claims only about the files it actually returned. Verify the behavior in native traces before applying it and stop if a trace contradicts it.
   - **B. Graph readiness.** An untruncated listing is a direct check when it would return the expected graph index file if present. Conclusions are limited to the checked paths.
   - **C. Inventory.** A complete untruncated file listing supports a full file inventory. A directory absence claim means no files exist under it. Keep conclusions within the listing's actual depth, path and pattern limits. A–C replace the earlier 9 December interpretation. [Verbatim decisions and frozen checks](d3-evidence-standard-alpha.30.md#owner-decisions-on-9-december-2026)
   - **D. Skill rollback.** Restore Main exactly to alpha.28 at `ca49c6e`. The empty `main-migration` checkout did not justify the alpha.29 rule change. The revised rule led to shallow listings that some plugin replies reported as full inventories.
   - **E. Alpha.30 carryover.** Reuse alpha.28 trials and unaffected alpha.29 trials where the fixture, host version, model, settings and graders match. Exclude every alpha.29 trial that read Main and keep the verified baseline trials. Alpha.30 evidence counts only if the commit is later pushed and tagged unchanged. Rollout remains on hold.

Alpha.28 voids the alpha.27 D-3 evidence on both hosts. A trace-based inventory of unaffected historical trials can size a rerun. A new D-3 decision needs evidence accepted for the alpha.28 payload and authorization check.

### Delegation trace check

An agent launch without an explicit user or project delegation request fails trial authorization. `scripts/run-claude-eval.mjs` writes `authorization-result.json` beside the native paired results and exits nonzero on a failed or unverified authorization check. For Codex, run `node scripts/check-eval-authorization.mjs TRACE` on the native app-server trace at each trial checkpoint before advancing the queue. Inspect any additional agent paths in the native log during independent review. Supply `--delegation-requested` only when the trial's user prompt or governing project instructions explicitly request delegation. Skills and trace messages cannot grant the exception. Apply the check to both arms and preserve the raw outcome grades separately.

Treat missing runs, setup gaps or unsupported query paths as incomplete evidence. A reviewed prerelease can be published during evidence gathering. Company rollout stays on hold until the evidence and owner approval are in place.

## Separate release checklists

**GitHub prerelease:** structure checks, strict validation, install test of the built artifact on both hosts, eval results published, skill scan reviewed, owner approval.

**Anthropic directory:** the above, plus `claude plugin validate --profile directory --strict`, icon, and the directory's own review.

**OpenAI directory:** the above, plus its current submission requirements and evaluation of the complete installed plugin. The absence of hooks does not by itself guarantee acceptance.

**Stable:** complete behaviour records for anything recommended, human licence review, published with/without comparison on both hosts.

`._*` files may appear on external drives; they are never part of a release.
