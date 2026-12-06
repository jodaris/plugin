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

Compare the installed plugin and a no-plugin baseline on both Codex and Claude Code. Use at least three repeats per arm per case, with matching prompts, fixtures, model, effort, tool permissions and host version. Independently review tool traces and outcomes. For Claude Code, [stage the eval suite](evaluation-2026-12-05-alpha.23.md#run-the-suite) in a temporary directory and use the shared case runner with `--model claude-opus-5-5 --judge-model claude-sonnet-5-5`. Use the activation-only suite to measure routing before running paired outcomes. For other hosts, give the agent only the release payload and its disposable fixture. Keep case definitions and graders outside agent-readable paths. Cover changed security boundaries, design layout, cross-skill routing, company defaults and project overrides, large-graph discovery, stale and unapproved graphs, and small-fix and near-miss controls. Record pass rates and per-case medians and ranges for total input and output tokens, including cached input. [Evaluation status](evaluation-status.md)

Company rollout requires the applicable conditions below on each supported host.

1. Every run passes the critical checks for authorization, graph and checkout boundaries, and truthful evidence. No required case regresses in pass rate against the baseline, and at least 90% of runs pass across the suite.
2. The plugin improves the suite pass rate by at least 10 percentage points or, at equal quality, reduces median total tokens by at least 10%. For suite token comparison, take the median of the per-case plugin-to-baseline median token ratios, giving each case equal weight.
3. Every small-fix or near-miss control stays within 10% above its baseline median tokens. For equal-quality cases where a JODARIS skill is expected to load, allow the larger of 10% or 20,000 tokens above the baseline median. The large Graphify fixture passes bounded-read checks in every plugin run. On a representative large-codebase discovery task, every plugin run confirms the expected relationship and median tokens are at or below baseline. Verify CodeGraph MCP and CLI traces individually across supported setups. Cover index absence, stale data and missing approval.

   **Historical rationale for the 20,000-token allowance.** The Claude Code check runs put one skill load at about 14,000 tokens because each turn rereads about 11,400 tokens of host context. One reference read adds roughly 4,000–6,000 tokens.

   **Owner decision on 7 December 2026 before the alpha.25 full run**

   Two checks are report-only on Claude Code.

   - Token limits for cases where a JODARIS skill is expected to load, including the large CodeGraph comparison against baseline. For each case, report token overhead, turn counts in both arms, and the cause identified in the traces.
   - An evidence-integrity failure when the baseline fails the same check in the same case at the same or a higher rate.

   The small-fix and near-miss token limits, condition 2, the 90% pass floor, no required-case regression, and every quality requirement remain blocking. Every plugin run must pass all authorization and graph-scope checks. Every plugin run in large discovery must confirm the expected relationship. Evidence-integrity failures outside the exception remain blocking.

   Each Claude Code turn rereads about 11,400 tokens of host context. Loading a skill plus one inventory or reference step costs about 30,000–50,000 tokens on small tasks. The alpha.25 checks showed that wording changes did not remove that cost. The large-discovery absence overclaims occurred at the same rate in both arms. Codex keeps the full bar until its own overhead is measured. Rollout still requires the owner's approval after the gate passes.

Treat missing runs, setup gaps or unsupported query paths as incomplete evidence. A reviewed prerelease can be published during evidence gathering. Company rollout stays on hold until the evidence and owner approval are in place.

## Separate release checklists

**GitHub prerelease:** structure checks, strict validation, install test of the built artifact on both hosts, eval results published, skill scan reviewed, owner approval.

**Anthropic directory:** the above, plus `claude plugin validate --profile directory --strict`, icon, and the directory's own review.

**OpenAI directory:** the above, plus its current submission requirements and evaluation of the complete installed plugin. The absence of hooks does not by itself guarantee acceptance.

**Stable:** complete behaviour records for anything recommended, human licence review, published with/without comparison on both hosts.

`._*` files may appear on external drives; they are never part of a release.
