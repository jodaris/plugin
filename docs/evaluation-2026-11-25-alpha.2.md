# Evaluation, 2026-11-25 (0.1.0-alpha.2), Claude Code 2.1.331

Written and judged with the authoring agent's cases; LLM graders are Claude Code's own.

## Activation defect found and changed

With the alpha.1 description, `nextjs-aws` met its answer criteria but loaded `jodaris-main` in 1 of 7 repeats. The single alpha.1 run that activated was not representative. The description now names Next.js, hosting and architecture review.

After that change, 12 cases, 4 runs each, no baseline arm: the 7 activation cases loaded the expected skill in 28 of 28 runs; the 3 non-activation cases loaded none in 12 of 12. All answer criteria were met except one of 4 `near-miss-question` runs. Because the description was rewritten after seeing the failure, `nextjs-aws` is no longer an independent test; `ai-extraction`, `lambda-scaling` and `near-miss-command` were added in the same step. `ai-extraction` was covered by the old description as well.

## Coexistence with the 0.4.0 skills

Scratch folders, old skills in `.claude/skills`, plugin loaded from its folder, 3 runs each. These count Skill calls only; answers were not graded.

| Request | No provider named | CLAUDE.md names the project skill |
| --- | --- | --- |
| Security | plugin 3/3 | **both loaded 3/3** |
| Architecture | old 2/3, plugin 1/3 | old 3/3 |
| AI engineering | old 3/3 | not run |
| Design | plugin 3/3 | not run |

Where both exist, selection is not predictable, and naming the old security skill did not stop the plugin's loading first. A project should have one or the other.

## Not done

Codex with alpha.2 or with the old skills, a baseline arm, real projects.

## Addendum: alpha.3 report format (Codex CLI 0.170.0)

The alpha.2 report schema was rejected by strict structured output (`allOf` not permitted), as suspected. The alpha.3 schema was accepted in 4 of 4 runs. The first report failed `scripts/validate-report.mjs` because it listed the host's shell as a scanner; after descriptions were added to the schema, 3 of 3 passed. One small file, one host. The installed skill was still alpha.2, and the CI gate itself was not run.
