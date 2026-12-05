# Upstream workflow validation

- **Date** 5 December 2026
- **Candidate** `0.1.0-alpha.18`
- **Hosts** Node 25.4.0 and Claude Code 2.1.337

The source build, generated-file check, offline structure checks, cached Python schema test, strict Claude plugin validation, and all nine Node tests passed. The workflow exposes only manual dispatch. Its pinned actions, read-only permissions and job summary were verified locally. The live release check reported zero changed watched paths for unslop and Hallmark.

Zero model eval repetitions ran. This change affects the maintainer workflow trigger and documentation. Claude Code was signed out, so the full prerelease model suite remains pending. The hosted manual dispatch remains unverified for alpha.18.
