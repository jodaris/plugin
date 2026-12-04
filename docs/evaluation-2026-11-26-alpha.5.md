# Local submission gate guidance

Source version: 0.1.0-alpha.5. Added the local-submission-gate evaluation for the safety gap where a working-tree pass was applied to a different selected/merged submission tree.

Model evaluation not run: it spends user quota; this change was checked with the source, generated manifest and schema validators. No previous evaluation result is carried forward. This is a local source candidate, not a published or installed release.

Validation on macOS arm64: Node 25.4.0, Claude Code 2.1.331, uvx 0.13.9. Build generation and generated-output check passed; source structure check passed twice; offline JSON Schema validation passed; strict Claude plugin validation passed with the existing missing-icon warning. The offline schema command required access to the existing uv cache after sandbox lock denial. No model case was run and no plugin installation, refresh, commit or publication was performed.
