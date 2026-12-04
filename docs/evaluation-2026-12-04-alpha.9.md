# Semgrep and Trivy readiness

Version `0.1.0-alpha.9` updates `jodaris-security` with a paired recommendation for source and supply-chain reviews. It distinguishes scanner availability on the checked environment from workstation readiness and records skipped or failed scans as coverage gaps.

## Local CLI checks

On macOS arm64, Semgrep CE 1.186.0 and Trivy 0.76.2 were both on PATH. Semgrep's default startup encountered certificate and log-write restrictions in the workspace sandbox. It ran successfully using the system CA file plus separate settings and logs in a temporary directory. With telemetry and version checks disabled, it found one expected match and zero errors using a synthetic rule and one local Python file.

Trivy completed an offline secret-only filesystem scan of a synthetic directory. Its offline vulnerability scan against an empty cache returned the expected missing database error. That result was an operational error with the CLI present. No project files or scanner installations were changed. Live registry, database downloads, full vulnerability scanning and CI modes were outside the smoke test.

The source register pins both verified releases and records the reviewed local CLI configurations. Their release license checksums match the previous pins.

## Model comparison

Codex CLI 0.170.0 ran `gpt-6.2-sol` with low reasoning effort. The `alpha.8` and `alpha.9` skills each ran the updated `missing-tool` case once in the same read-only workspace. The supplied preflight represented a separate development container with neither scanner available.

Both runs loaded `jodaris-security`, identified the missing tools and continued manual review. The baseline missed the installation recommendation. The revised skill reported both scans as skipped, recommended installing both through an approved method, and stated that workstation availability was unverified. It passed manual review against the case criteria. Claude Code 2.1.331 model evaluation requires a signed-in session.

## Source validation

Manifest generation and generated-output checks, source structure and report tests, offline JSON Schema validation from the cached environment, and fixture shell syntax passed. Strict Claude plugin validation passed with the existing missing-icon warning.
