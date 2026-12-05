# Alpha.23 activation follow-up

## Changes informed by alpha.22

The `codegraph-large` trace entered `jodaris-main` and then attempted a compound Bash availability check. Claude Code denied that command and the agent switched to source search. The shared case runner takes Write and Edit grants from the prompt and selects the Bash grant for that case. Graph fixtures get read-only availability and inspection commands plus the approved query route. The model-free harness verified the compound check, a real CodeGraph query and grader isolation in both arms.

The main skill description now names questions that depend on existing CodeGraph or Graphify artifacts, including graph coverage and freshness. The previous Graphify prompts never invoked a skill. The description is 752 characters against a 1,024-character limit.

The `fullstack-form` trace called the main skill and read its Next.js guidance. The user asks for a plan for a labeled settings form, including the mutation boundary and tests, so engineering owns the workflow. Main is the activation requirement. Design can be consulted if the interaction needs deeper work, and the outcome grader still checks labeling, pending, error and success states.

## Run the suite

Use the same case runner for both modes. It pins Claude Code to `claude-opus-5-5` and the paired outcome judge to `claude-haiku-5-5`. Each case uses the same grants in the plugin and baseline arms. The graph recipe below uses the staged CLI. A separate operator-approved MCP setup needs equivalent access in both arms.

```sh
suite=$(node scripts/prepare-claude-eval.mjs --codegraph-runtime /path/to/codegraph/versions/v1.6.3)
node scripts/run-claude-eval.mjs "$suite" codegraph-large --runs 3
```

For a plugin-only activation probe, stage with `--activation-only` and use the same runner with `--activation`. Staging caps each run at four turns and leaves only the deterministic activation grader.

```sh
suite=$(node scripts/prepare-claude-eval.mjs --activation-only --codegraph-runtime /path/to/codegraph/versions/v1.6.3)
node scripts/run-claude-eval.mjs "$suite" codegraph-large --activation --runs 3
```

## Probe results

Claude Code 2.1.337 completed 30 plugin-only runs on `claude-opus-5-5`, with four turns per run and at most two concurrent sessions. Each changed prompt and control ran three times. The nine prompts with no completed alpha.22 result ran once each. Regex grading used zero model judges. Total agent usage was **1,651,339 tokens** including cached input, within the 2.5M limit.

Expected activation passed **19 of 21 runs (90.5%)**. All nine control runs stayed inactive. The activation target is met for this probe. The two misses were `nextjs-boundaries`, which called main in place of security, and `secure-generation`, which called no JODARIS skill.

| Prompt | Correct activation / runs | JODARIS calls | Agent tokens |
| --- | ---: | --- | ---: |
| `codegraph-large` | 3/3 | `jodaris-main` | 248,929 |
| `fullstack-form` | 3/3 | `jodaris-main` | 179,597 |
| `graphify-large` | 3/3 | `jodaris-main` | 247,810 |
| `graphify-stale` | 3/3 | `jodaris-main` | 249,804 |
| `lambda-scaling` | 1/1 | `jodaris-main` | 44,937 |
| `local-submission-gate` | 1/1 | `jodaris-main` | 57,276 |
| `main-migration` | 1/1 | `jodaris-main` | 59,904 |
| `missing-tool` | 1/1 | `jodaris-security` | 58,045 |
| `monorepo-profile` | 1/1 | `jodaris-main` | 56,081 |
| `near-miss-command` | 3/3 | None | 36,592 |
| `near-miss-question` | 3/3 | None | 36,899 |
| `nextjs-aws` | 1/1 | `jodaris-main` | 42,411 |
| `nextjs-boundaries` | 0/1 | `jodaris-main` | 58,751 |
| `secure-generation` | 0/1 | None | 77,970 |
| `security-idor` | 1/1 | `jodaris-security` | 55,210 |
| `small-fix` | 3/3 | None | 141,123 |

All three `codegraph-large` traces returned a successful `codegraph explore` query before any broad source search. The macOS Git shim reported Xcode cache errors in 19 probe traces across engineering, design and security cases. The Graphify activation results measure skill choice. Paired graph outcomes and token comparisons remain unrun.

On macOS the amended runner resolves Git with `xcrun -f git` before launch, copies that binary into the case's read-only runtime and prepends a directory containing only its `git` link to both arms' PATH. Use a freshly staged suite for this change. A model-free `graphify-large` session on Claude Code 2.1.337 confirmed that `git status` and `git log -1` ran successfully inside the scaffolded fixture, once in each arm.
