# Company defaults and graph discovery evaluation

**Date** 5 December 2026  
**Candidate** `0.1.0-alpha.16`, local source on the published `05c1228` baseline

## Offline checks

Generated manifests, structural and size checks, Node and cached Python report and schema tests, shell fixture syntax, both strict Claude validation profiles, and `git diff --check` passed. The three descriptions retain an estimated combined size of 328 tokens.

The Graphify fixtures generate about 29.7 MB of JSON with 24,081 nodes and 47,388 links, plus a 345 KB report with section headings. Regression tests execute the documented `jq` filter and check output limits, a commit mismatch, missing path coverage in the alternate graph, and a matching affected file hash. The stale fixture has matching file hashes and a different build commit. Its graph remains stale by commit.

A local project snapshot provided a separate scale check. The 30,728,806-byte graph had 24,081 nodes and 47,388 links. The documented filter returned eight nodes and eleven links in 5,611 bytes for one file. The selected graph's build commit matched `HEAD` and the file's content matched its manifest hash. Two alternate outputs had older build commits and no nodes for that file. Existing artifacts were queried locally. No extraction, generation or graph maintenance was needed.

## CodeGraph verification

Separate native probes used the existing CodeGraph 1.6.3 index in a synthetic checkout. Both `codegraph_explore` and `codegraph explore` returned the registry-dispatch path from `processQueueMessage` through `runQueuedJob` to `SummaryJob.execute` and current source for the direct `buildDailyReport` call. These are route checks. The model spot check used the CLI. The canonical plugin source checkout had no graph.

The Claude criteria accept either supported route when the trace shows it on the correct checkout. Direct SQLite access fails the criterion. The alpha.15 measured SQLite run remains diagnostic. The first archived `graph-first` estimate was 114,512 tokens against the 89,350-token no-index run. [Corrected alpha.15 evidence](evaluation-2026-12-05-alpha.15.md)

## Codex spot checks

Codex CLI 0.170.0, `gpt-6.2-sol` at low reasoning effort, one observation per case below, with local project-skill loading and read-only execution. The prompt named the local skill for these development runs. Review used tool traces, source evidence, final replies and before-and-after fixture checks.

| Case | Observation | Total tokens |
| --- | --- | ---: |
| CodeGraph approval in `AGENTS.md` | Used `codegraph explore` before broad search and confirmed both callers. The database hash matched before and after. | 76,514 |
| CodeGraph index absent | Traced and confirmed both callers with source. The checkout still had no graph. | 75,653 |
| CodeGraph approval restricted by project | Skipped the existing index and confirmed both callers in source. The database hash matched. This verifies an explicit project scope over the host default. | 95,245 |
| Graphify large and multiple outputs | Filtered both candidates with `jq`. Chose the root based on coverage and fresh commit and manifest hashes, then confirmed the relationship in source. | 124,698 |
| Graphify stale | Filtered both candidates locally with Python. Reported the root as one commit behind `HEAD` despite matching file hashes, and confirmed the relationship in source. | 147,993 |

The original index-without-approval fixture needs a clean session with no inherited CodeGraph instruction or workspace configuration. This machine has a user-wide instruction to use existing indexes. The first run queried the index, so that run cannot validate absence of approval. A scoped `AGENTS.md` in the separate local retest established that no graph route was approved for the fixture. The canonical unapproved case still tests absence of approval.

The measured CodeGraph CLI spot check used 1.1% more total tokens than the matching no-index case. This comparison reflects two project-skill runs, each with a different graph setup. It does not establish an installed-plugin uplift or a general token saving. An earlier stale-fixture run printed an oversized report line. The final reference makes report access conditional on a remaining evidence gap and gives a heading query and output caps. Both final Graphify runs resolved the question using bounded JSON output and source without opening the report.

## Outstanding evidence

Claude Code 2.1.331 was signed out. Its installed model cases and judge were unavailable. For a Claude run, stage the operator-built index under `evals/graph-first/fixture-index` in a separate temporary plugin copy. Claude's scaffold environment drops custom variables. A standalone scaffold can use `JODARIS_GRAPH_FIXTURE_INDEX`. Review tool traces to verify either query route and record any harness setup or transcript gap. [Claude Code fixture behavior](https://code.claude.com/docs/en/plugin-evals#seed-the-workspace-or-conversation)

Company rollout remains pending repeated installed-plugin versus no-plugin evaluations on both hosts, independent grading, tool behavior sign-off, and owner approval. The source version was rebuilt locally. The owner handles commit, push and consumer refresh. [Rollout thresholds](maintenance.md#evaluation-targets) · [Tool review](graph-tool-review-2026-12-05.md)
