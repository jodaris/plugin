# Tool selection and execution scope

Use tools as evidence sources within the audit, not as substitutes for reviewing trust boundaries. Choose only the capabilities relevant to the target and available in the environment. Verify current official installation/CLI documentation and pin versions in automation. These tools have different runtimes; they are not all npm development dependencies.

## Local scanner readiness

Recommend **Semgrep CE and Trivy** as complementary developer tools for audits covering both source code and supply chain. Check the project's configured runners first, then check each applicable CLI separately in the intended local environment. Use Semgrep for supported source languages and Trivy for relevant dependencies, images, infrastructure configuration or secrets. For a focused review, select only the coverage the task needs.

- If a scanner is unavailable, identify it, the environment actually checked and the coverage it would add. Recommend installing the missing CLI through the project's approved method for the developer's OS, using the [Semgrep CE setup](https://semgrep.dev/products/community-edition/) or [Trivy installation guide](https://trivy.dev/docs/latest/getting-started/installation/) as appropriate. Recommend both when both are missing for a combined review. Request separate authorization before installing anything.
- If only a container, remote runner or CI environment was checked, report availability there. If discovery was blocked, mark availability unverified. If a CLI was found but its rules, database, permissions or startup blocked the scan, report the operational failure.
- Continue with source review and other available evidence, label skipped or failed scans and record the coverage gap. A project-required scanner follows that project's gate policy.

Use reviewed local Semgrep rules and project-approved Trivy database and check sources. Consider registry or database fetches, telemetry and version checks when selecting local or offline settings. Verify options against the installed versions. [Semgrep CLI and metrics](https://docs.semgrep.dev/cli-reference) · [Trivy network requirements](https://trivy.dev/docs/latest/guide/advanced/air-gap/)

## Tool selection

| Tool | Suitable use and operating boundary |
| --- | --- |
| Trivy | Known dependency/container vulnerabilities, IaC configuration and secrets. Keep database/update failures visible and include unfixed findings. |
| Semgrep | Stack-specific source patterns/taint analysis using reviewed, pinned rules. Review matches in context; parser errors and unsupported files affect coverage. |
| TruffleHog or Gitleaks | Credential discovery across the explicitly selected filesystem/history. Verification can contact real providers; disable it unless that contact is authorized. Redact detected values. |
| Strix | Scoped dynamic investigation and reproducible validation in an isolated disposable target. Requires its own runtime/model configuration; do not silently launch it against production. |
| Nuclei | Approved template checks against a specific authorized test target, with reviewed templates and rate limits. No broad discovery or intrusive templates by default. |
| SkillSpector | Assess downloaded skills/MCP bundles for executable behavior, injection, exfiltration and excessive permissions before adoption. Integrity hashes alone do not assess behavior. |
| ClamAV | Malware checks for uploaded/downloaded binary artifacts when that threat is relevant; maintain signatures. It does not replace code or dependency review. |
| PyRIT | Deliberately scoped AI-system adversarial evaluation with test identities and controlled model/tool spend. Ordinary model quality evaluation remains a separate domain. |

Codex Security, Claude Code Security Review, Security Guidance and Raptor are optional analysis environments. Select one appropriate runner rather than installing every agent framework. Separate a CI source-review runner from privileged deployment jobs. A missing tool should be an explicit coverage limit or a gate failure when required by project policy, never fabricated scan output.
