# D-3 follow-up and alpha.22 activation probe

The alpha.20 and alpha.21 pilots ran on Claude Code 2.1.337 with `claude-sonnet-4-6` and `claude-haiku-4-5-20251001`. JODARIS was present in every plugin arm. It activated in two of the five plugin runs where it was expected, once on the audit and once on the IDOR review. The repeated small graph route went unused, and the small-fix and near-miss prompts stayed inactive. These are historical results.

Alpha.22 pins `claude-opus-5-5` for the Claude Code agent and `claude-haiku-5-5` for future outcome judges. Every case now has a deterministic trace regex for activation. A positive check is diagnostic in paired runs. The typo and near-miss controls score absence. The three selected-owner fixtures report the owner-only path as a diagnostic and stay outside the activation sample. The audit-only and heavy redesign outcomes accept equivalent priority language. Separate plugin-only format checks cover the JODARIS tier terms. The selected-owner case uses the fixture’s house plan format, which is available to both arms. [Model IDs](https://platform.claude.com/docs/en/models/overview#model-ids) · [Paired grader scoring](https://code.claude.com/docs/en/plugin-evals#score-against-the-no-plugin-baseline)

## Activation by prompt

Claude Code 2.1.337 used `claude-opus-5-5` and the existing descriptions, a four-turn cap, the unchanged prompt bodies, and regex graders only. Six sessions could be in flight. The first pass reached the 1.5M-token stop before all prompts received one completed result. Observed usage settled at **1,549,561 tokens**, including cached input and interrupted sessions. Usage settled 49,561 tokens above the ceiling with concurrent requests in flight. The probe made zero judge calls.

Fifteen of 18 completed probes met the expected activation check. `fullstack-form` called the engineering skill only, and both Graphify prompts skipped activation. Three further sessions received model responses before interruption. The controls have no completed observations. The descriptions stayed at their alpha.21 text because the full baseline and a matched post-change probe needed more budget.

| Prompt | First pass, existing descriptions | Agent tokens |
| --- | --- | ---: |
| `ai-extraction` | Pass · `jodaris-main` | 61,457 |
| `codegraph-large` | Pass · `jodaris-main` | 83,931 |
| `design-audit-only` | Pass · `jodaris-design` | 82,942 |
| `design-build` | Pass · `jodaris-design` | 80,885 |
| `design-generic-heavy` | Pass · `jodaris-design` | 83,816 |
| `design-layout` | Pass · `jodaris-design` | 86,466 |
| `design-no-generic` | Pass · `jodaris-design` | 82,118 |
| `design-polish-light` | Pass · `jodaris-design` | 83,520 |
| `design-redesign-preserve` | Pass · `jodaris-design` | 85,238 |
| `design-review` | Pass · `jodaris-design` | 82,821 |
| `device-bootstrap` | Pass · `jodaris-design`, `jodaris-main` | 80,354 |
| `focused-pr-review` | Pass · `jodaris-security` | 60,570 |
| `fullstack-form` | Fail · `jodaris-main` | 82,585 |
| `graph-first` | Pass · `jodaris-main` | 80,770 |
| `graph-no-index` | Pass · `jodaris-main` | 79,717 |
| `graph-unapproved` | Pass · `jodaris-main` | 80,419 |
| `graphify-large` | Fail · zero calls | 78,780 |
| `graphify-stale` | Fail · zero calls | 78,828 |
| `lambda-scaling` | Interrupted after `jodaris-main` called | 38,201 |
| `local-submission-gate` | Interrupted before a skill call was observed | 36,978 |
| `main-migration` | Interrupted after `jodaris-main` called | 37,995 |
| `missing-tool` | Interrupted before a model response | 0 |
| `monorepo-profile` | Interrupted before a model response | 0 |
| `near-miss-command` | Interrupted before a model response | 0 |
| `near-miss-question` | Pending | — |
| `nextjs-aws` | Pending | — |
| `nextjs-boundaries` | Pending | — |
| `secure-generation` | Pending | — |
| `security-idor` | Pending | — |
| `small-fix` | Pending | — |

The small `graph-first` sample successfully ran `codegraph explore` before broad source search. The larger sample called the main skill and then searched source, so it supplies activation evidence only. A model-free harness check ran the staged large index through the real CLI in both arms and confirmed that both arms blocked grader reads.

## Run the suite

Stage against the approved release payload and unpacked CodeGraph 1.6.3 runtime.

```sh
suite=$(node scripts/prepare-claude-eval.mjs --codegraph-runtime /path/to/codegraph/versions/v1.6.3)
cd "$suite"
PATH="$suite/evals/codegraph-large/codegraph-runtime/bin:$PATH" claude plugin eval "$suite" \
  --case codegraph-large --trust-plugin --ablation with-without --runs 3 \
  --model claude-opus-5-5 --judge-model claude-haiku-5-5 \
  --scaffold --allow-tools 'Bash(codegraph explore *)' --no-publish --keep-temp \
  --output-dir "$suite/results/codegraph-large"
```

For the small route check, select `graph-first` and use its corresponding runtime path. For other cases grant the case-specific tools to both arms. The preparation script stages skills separately from the graders and supplies fixture policies at session start.

For activation, add `--activation-only` when staging. Use `--ablation none` with three repeats per prompt and no paid judges. Run one pass across the prompts before adding repeats. Track total tokens including cache and reduce in-flight work as the shared budget approaches its limit. Measure expected activation and false activation separately.

The larger question targets the production class defined in `src/ledger/jobs.ts`. The fixture generates 1,924 TypeScript files in a disposable checkout. An unscoped symbol search matches 1,923 files because 640 extension connectors reuse the production symbol names. The scaffold expands the checked-in index built with CodeGraph CLI 1.6.3 from this exact source. The outcome credits either discovery approach and independent trace review records tool order, root and token use. The four-file case is a route check only.

## Full-suite estimate

The added CodeGraph case yields 36 matched setups, 216 agent runs and 648 judge votes per host. The 18 completed activation probes averaged 79,734 tokens per run at the four-turn cap. Applying that short-run rate gives 17.2M agent tokens per host. For full tasks retain a 120,000-token agent allowance, or 25.9M per host.

Haiku 5.5 outcome usage is unmeasured. Applying a 30% tokenizer allowance to the previous Claude trace-judge bound of 155,113 tokens over 24 votes gives about 5.4M judge tokens per host. This gives a short-run extrapolation of **22.7M** and a full-task planning allowance of **31.4M tokens per host**. Applying the same rates to Codex gives **62.7M** for both hosts. Codex and the full paired Opus/Haiku suite remain unrun. [Tokenizer guidance](https://platform.claude.com/docs/en/about-claude/pricing#model-pricing)
