# Review remediation evidence

The working tree includes secure implementation and cross-domain guidance, lighter runtime references, source and eval checks, and adoption and packaging changes. Project policy still sets stack choices, accessibility and performance targets, security severity and promotion thresholds.

## Local verification

- macOS arm64 with Node 25.4.0 passed generated manifest, structure and eval checks, report validator tests with one accepted and 25 rejected reports, and the Node strict-output schema test. The cached Python JSON Schema check also passed.
- Shell fixture syntax, workflow YAML, read-only CI permissions and both action pins were checked locally. A temporary negative fixture confirmed rejection of a missing case file, an unregistered GitHub link, an incomplete recommended source and an oversized skill.
- Claude Code 2.1.331 passed strict plugin and directory-profile validation with the 512 px icon. Installed behavior and directory acceptance were outside this check.
- A default prerelease bundle and explicit stable bundle built. An invalid prerelease identifier failed. The security digest matched an identical vendored copy and changed after a reference edit.

## Model runs

Codex CLI 0.170.0 used `gpt-6.2-sol` at low reasoning effort. The secure-generation test used six independent fixture directories, three with no JODARIS skills and three with `alpha.12` project skills. Manual grading and reruns of generated tests found 3/3 passes per arm. All six implemented scoped, parameterized reads with tests. The project-skill arm read both the engineering and security skills. Median total tokens were 85,763 versus 140,834 including cached input. This test showed no quality uplift and higher context use with the project skills.

Single-run `alpha.14` project-skill spot checks passed for full-stack composition, focused PR review, the selected process owner, design layout, small fix, developer setup and exact candidate gates. The first missing-tool run reported both gaps but omitted the setup recommendation. After the source clarified the recommendation for read-only containers, a fresh run passed and recommended both scanners in an approved environment.

Grading was manual. Claude Code authentication, installed-plugin repetitions on both hosts, independent grading and hosted CI are outstanding. See [evaluation status](evaluation-status.md) for historical comparisons and freshness.
