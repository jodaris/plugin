# Optional security tools

Choose tools for the covered surface and use the project's configured runners. Record a coverage gap if the required evidence is unavailable. See the source register for attribution and review status.

| Need | Tool choice | Fallback |
| --- | --- | --- |
| Local source and supply-chain checks | [Semgrep CE](https://github.com/semgrep/semgrep) and [Trivy](https://github.com/aquasecurity/trivy). See [readiness and scope](tools-scope.md#local-scanner-readiness) | Source review and relevant scan evidence from the project's trusted runner |
| Secret history review | Project-approved local scanner such as Gitleaks | Review authorized history and redact any sensitive results |
| Third-party skill review | Existing [SkillSpector](https://github.com/NVIDIA/SkillSpector) setup is optional | Inspect entry points, scripts, network destinations and permissions manually |
| Malware screening | Project-approved scanner for the affected artifact | Report the screening gap |

CI enforcement and remote platform setup belong to the consuming project.
