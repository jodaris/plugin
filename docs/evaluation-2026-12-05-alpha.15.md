# Graph-first evaluation

`0.1.0-alpha.15` makes approved existing graphs visible in the first engineering rule. The working tree uses the checkout boundary, current source confirmation and explicit graph reporting. [Tool behavior review and approval status](graph-tool-review-2026-12-05.md)

## Fixture and verification

The cases share the same TypeScript fixture and user prompt. `buildDailyReport` calls `SummaryJob.execute` directly. `processQueueMessage` reaches it through a runtime registry key. A literal search for `SummaryJob` does not reach the queue entry point directly.

The maintainer prepared a real CodeGraph `1.6.3` database in a synthetic directory outside the plugin. For future evaluator runs, supply an operator-built index from the same fixture through `JODARIS_GRAPH_FIXTURE_INDEX`. The graph case copies an existing artifact at setup. The companion starts with only source. Record a setup gap when an evaluator cannot supply the graph or MCP tool. CI only checks fixture syntax and structure.

A direct `codegraph_explore` MCP probe on the real fixture returned the synthesized `runQueuedJob` to `SummaryJob.execute` link. The returned current code confirmed the registry and queue path. Reading `src/reports.ts` confirmed the direct call. An initial Codex graph run also used `codegraph explore`. These probes are separate from the measured pair below. Graphify verification read a pinned upstream example graph as local JSON and checked its `Client` and `AsyncClient` nodes against the published sample source. No Graphify command or extraction was run.

## Paired Codex spot check

Codex CLI 0.170.0, `gpt-6.2-sol` at low reasoning effort, one run per arm in isolated read-only repositories with the `alpha.15` local project skill explicitly requested. The first attempt let the no-index agent find a sibling fixture. That outcome was excluded from the comparison. The skill and grader now specify the affected checkout, and the final pair used separate scratch repositories.

| Case | Outcome | Input tokens including cached input | Output tokens | Total tokens |
| --- | --- | ---: | ---: | ---: |
| `graph-first` | Failed the supported-route criterion. Read CodeGraph's internal database through SQLite and confirmed both callers from source | 113,720 | 792 | 114,512 |
| `graph-no-index` | Read the skill, used source search and confirmed both callers. No graph was created or altered | 88,768 | 582 | 89,350 |

The CodeGraph database hash matched before and after the final pair. The no-index repository still had no index. The unsupported query run used 28.2% more total tokens on this small fixture. The comparison is diagnostic and cannot count toward rollout. The installed-plugin grader remained unrun because Claude Code was signed out.

## Local source checks

Generated manifests, structure and word budgets, report tests, Node and cached Python schema checks, shell fixture syntax, and both strict Claude validation profiles passed on macOS. No graph was present or used for the canonical checkout. No tools, hooks, telemetry settings or installed plugins were changed.
