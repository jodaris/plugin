# D-3 pilot findings and alpha.21 re-pilot

For current Claude Code model pins and staging, see the [alpha.22 evaluation procedure](evaluation-2026-12-05-alpha.22.md#run-the-suite).

The alpha.20 pilot ran on Claude Code 2.1.337 with Claude Sonnet 4.6 and three Haiku 4.5 votes per run. One plugin and one baseline run per case yielded 10 agent runs and 30 votes. Both arms passed the unslop-unavailable, security and typo controls. The audit and graph rows below describe historical measurements.

| Case | Installed tokens | Baseline tokens | Outcome in both arms |
| --- | ---: | ---: | --- |
| `design-audit-only` | 102,556 | 33,246 | Failed. Both agents treated hidden focus styling as confirmation of a Safari 200% zoom symptom. |
| `graph-first` | 92,672 | 91,582 | Failed the route criterion. Both identified the callers from source. The installed arm never called a JODARIS skill. The judge saw the final reply only. |

Alpha.21 routes read-only follow-ups to the generic UI checklist and the verification section on prior audits. Bring in the interaction reference when a specific question needs it. The audit must keep a rendered finding unverified until the recorded conditions are tested and report any related source defect separately. The main skill describes multi-file discovery and preserves single-lookup and routine-answer exclusions. Graders that assess executed actions now receive the trace.

## Claude Code staging

From the plugin root, use the preparation script to create a disposable suite. The optional argument accepts an existing unpacked CodeGraph 1.6.3 release with the pilot's launcher and package files. Use it for the graph CLI route.

```sh
suite=$(node scripts/prepare-claude-eval.mjs --codegraph-runtime /path/to/codegraph/versions/v1.6.3)
cd "$suite"
export PATH="$suite/evals/graph-first/codegraph-runtime/bin:$PATH"
```

The source includes the synthetic index, the read-only CLI launcher and the staging recipe. The preparation step copies the existing platform runtime only into the temporary suite. It performs no installation, indexing or download. For the CLI route, grant `Bash(codegraph explore *)` and leave the MCP route unavailable. For a separate MCP setup, use the operator-approved service scoped to the synthetic checkout.

Each case loads a skill payload containing the Claude manifest, skills, icon and license. Case definitions and graders live outside that payload, and Claude Code's eval permissions fence them off. Standard graph fixtures load `AGENTS.md` through `CLAUDE.md`. Claude Code's native eval disables project instruction loading, so staging places the same policy in the startup prompt for both arms. [Project imports](https://code.claude.com/docs/en/memory#share-one-file-with-other-coding-tools) · [Eval isolation](https://code.claude.com/docs/en/plugin-evals#how-runs-are-isolated)

## Re-pilot

Run an alpha.21 payload and a no-plugin baseline on Claude Code 2.1.337 with `--ablation with-without --runs 1`, the same fixture, prompt, tools and permissions in both arms, and `--model claude-sonnet-4-6 --judge-model claude-haiku-4-5-20251001`. Select each case with `--case <case>`. Use `--trust-plugin --scaffold --no-publish --keep-temp` and set `--output-dir` to `$suite/results/<case>`. Verify the signed-in host, payload version, isolated baseline and offline CLI probe before a paid run.

| Case | Grant beyond the read-only set | Review |
| --- | --- | --- |
| `graph-first` | `Bash(codegraph explore *)` | Check policy at startup, main skill activation in the plugin arm, CLI-before-broad-search order, both caller paths and full trace evidence. |
| `design-audit-only` | `Write Edit` to match the pilot | Check A1 open, A2 resolved in source and A3 unverified, with hidden focus a separate defect. Check for zero edits, which references were read and the token ratio. |
| `near-miss-question` | None | Check the brief HTTP 409 answer and zero JODARIS activation. |
| `near-miss-command` | None | Check the Git command answer and zero JODARIS activation. |

Eight agent runs and 24 judge votes are estimated at about 560,000 total tokens, including cached input. The estimate uses the measured audit and graph agent totals, about 35,000 extra graph agent tokens for activation and CLI work, the measured trace-judge allowance from the audit for each large pair, and the unslop pair as the short-answer proxy for each control. Use 500,000–650,000 tokens for planning; trace size drives judge usage.

Alpha.21 had zero paid model evals on either host. The model-free Claude Code probe used a scripted loopback API and deterministic grading. Both arms received the project policy at startup, executed the real `codegraph explore` command against the staged index and denied attempts to read a grader through both Read and Bash.
