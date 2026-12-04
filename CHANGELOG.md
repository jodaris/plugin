# Changelog

## 0.1.0-alpha.9 — 2026-12-04

- Make Semgrep CE and Trivy explicit recommendations for applicable security reviews, with local availability checks and clear reporting of missing or unusable scanners.

## 0.1.0-alpha.8 — 2026-12-04

- Add Apple HIG-informed checks for rendered spacing, alignment and reflow to `jodaris-design`, with a settings-screen evaluation.

## 0.1.0-alpha.7 — 2026-12-04

- Make token efficiency explicit in `jodaris-main` by focusing reads, bounding tool output and reusing evidence while preserving verification.

## 0.1.0-alpha.6 — 2026-11-26

- Add platform-aware device/bootstrap and updater guidance, separating inspection, managed tool versions, workspace scope and user-owned agent registrations.

## 0.1.0-alpha.5 — 2026-11-26

- Add shared local/CI submission validation guidance, binding isolated checks to the exact proposed tree and base while preserving remote review and provenance.

## 0.1.0-alpha.4

- jodaris-main: use a project's existing code graph before broad text search; never build one unasked.
- Register: Graphify added.

## 0.1.0-alpha.3

- Security report schema: strict-output compatible; every field present, null where unknown. Cross-field rules moved to `scripts/validate-report.mjs`.
- `scripts/bundle.mjs`: pinned release snapshot for projects that vendor JODARIS.

## 0.1.0-alpha.2

- Architecture: tracing ownership and layers, affected-consumer checks, recording decisions.
- AI engineering: inference budgets, version records, wider evaluation cases.
- jodaris-main: activation text names Next.js, hosting and architecture review.
- Three new eval cases.
- Next.js: corrected server-action encryption key advice (made after the alpha.1 evaluation).

## 0.1.0-alpha.1

- First milestone: three skills, host packaging, source register.
