# Device bootstrap guidance

Version 0.1.0-alpha.6 corrects safety gaps in workstation setup and updater guidance. Added device-bootstrap as a focused model-evaluation case. Model evaluation was not run because it consumes user quota; no prior model result is carried forward. This is a source candidate, not a published or installed release.

Host: macOS arm64, Node 25.4.0 and Claude Code 2.1.331.

Validation passed: `node scripts/build.mjs`, `node scripts/build.mjs --check`, `node scripts/check.mjs`, the cached offline JSON Schema test, and `claude plugin validate --strict .`. Strict plugin validation retains the existing missing-icon warning. The new `device-bootstrap` model case was not run; it consumes user quota.

A consuming project verified its local synchronization and validation workflow. Installed Claude/Codex plugin caches were not refreshed. Native Windows execution and model evaluation remain unverified.
