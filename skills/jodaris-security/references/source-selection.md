# Source selection

Drafted 2026-11-17, revised 2026-11-25. Pinned revisions, licences and behavior records live in the repository's `sources/sources.json`. This is independently authored guidance with links to its methodological sources; it does not redistribute the upstream skill libraries, scanners, datasets or exploit content. Preserve each project's license and review exact versions before adopting code/tools. There is one selected security-domain provider, not an automatic stack of overlapping skills.

## Primary foundations

| Source | Selected contribution | Adaptation |
| --- | --- | --- |
| [Cloudflare security-audit-skill](https://github.com/cloudflare/security-audit-skill) | Coverage-led source review, candidate challenge and structured evidence | Keep focused reviews small; make incomplete coverage and unresolved claims explicit. Independence depends on available, permitted execution contexts. |
| [Strix](https://github.com/usestrix/strix) | Reproducibility and validation of actual security impact | Use its methodology throughout; running the tool is conditional on an authorized isolated target and runtime configuration. |

## Supporting tools and alternatives

| Resource | Selection decision |
| --- | --- |
| [Trivy](https://github.com/aquasecurity/trivy) | Recommended developer and CI complement for dependencies, configuration, artifacts and secrets. See [local scanner readiness](tools-scope.md#local-scanner-readiness) |
| [Semgrep CE](https://github.com/semgrep/semgrep) | Recommended developer and CI source analysis where the language is supported. Use reviewed rules under their applicable terms. See [local scanner readiness](tools-scope.md#local-scanner-readiness) |
| [TruffleHog](https://github.com/trufflesecurity/trufflehog) | Secret/history review as a user-installed binary (AGPL-3.0, never bundled); live credential verification requires separate scope. [Gitleaks](https://github.com/gitleaks/gitleaks) (MIT) is an alternative |
| [Nuclei](https://github.com/projectdiscovery/nuclei) | Conditional dynamic template checks against an explicitly authorized target |
| [SkillSpector](https://github.com/NVIDIA/SkillSpector) | Recommended for reviewing third-party agent skills or MCP bundles before adoption |
| [Codex Security](https://github.com/openai/codex-security) | Optional; the package is public but running scans requires Codex Security access. Distinguish it from a general Codex invocation running this skill |
| [ClamAV](https://github.com/Cisco-Talos/clamav) | Conditional malware screening for binary/upload pipelines |
| [Claude Code Security Review](https://github.com/anthropics/claude-code-security-review) | Optional change-review runner; its documented prompt-injection limitation requires a trusted review context |
| [BLA](https://github.com/qybaihe/bla) | Deferred: artifact/anti-reverse-engineering hardening does not provide the application's audit or deployment gate |
| [PyRIT](https://github.com/microsoft/PyRIT) | Conditional AI red-team evaluation with explicit target and spend boundaries |
| [Security Guidance](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/security-guidance) | Optional Claude development hooks/reviews; not a portable CI requirement. The supplied marketplace URL was inaccessible; this is the official source repository. |
| [Raptor](https://github.com/gadievron/raptor) | Optional specialist research framework; no default dependency on its full orchestration/runtime |

CI enforcement belongs to the consuming project. A trusted runner must actually invoke this skill, validate the resulting report and prevent promotion on failure; merely mentioning the skill in workflow prose is not an audit. Tool/API configuration, remote rollout and environment protections remain explicit project setup.
