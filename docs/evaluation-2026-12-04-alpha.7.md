# Token efficiency in JODARIS Main

Version `0.1.0-alpha.7` asks `jodaris-main` to focus reads, bound tool output, reuse evidence and report concisely while expanding context when verification requires it.

## Model comparison

Codex CLI 0.170.0 on macOS arm64 ran the existing `monorepo-profile` prompt three times per version, alternating `alpha.6` and `alpha.7`. All runs used `gpt-6.2-sol` with low reasoning effort, the same fixture and read-only sandbox, and the skill loaded as a local project skill. The only fixture change was swapping `SKILL.md` between versions. User configuration was ignored. Every run read `jodaris-main`.

| Measure | `alpha.6` median (range) | `alpha.7` median (range) |
| --- | ---: | ---: |
| Input tokens, including cached input | 100,809 (77,462–102,899) | 77,107 (76,745–99,885) |
| Uncached input tokens | 11,337 (7,318–11,635) | 6,963 (6,857–10,925) |
| Output tokens | 1,248 (1,141–1,271) | 1,221 (1,077–1,273) |
| Total input and output tokens | 102,080 (78,603–104,147) | 78,184 (77,966–101,158) |

Median total tokens were 23% lower on this fixture. The ranges overlap. Two baseline runs and one candidate run used web search, and both versions sometimes read whole references. The comparison covers one task with three repeats per version, so the size of the saving across other tasks is unverified.

All six responses met the existing criteria on manual review. Each identified Tauri and proposed a typed IPC contract, scoped command access or storage paths, and a test plan covering native or IPC behavior and the packaged app. The Claude Code 2.1.331 model eval stopped at authentication before making a model call. The Codex results cover project-skill loading. Installed-plugin behavior remains to be verified after refresh.

## Source validation

Manifest generation and the generated-output check passed on Node 25.4.0. Source structure and report tests passed. JSON Schema validation passed offline using the cached `jsonschema` environment because `uvx` could not lock its cache in the workspace sandbox. Strict Claude plugin validation passed with the existing missing-icon warning.
