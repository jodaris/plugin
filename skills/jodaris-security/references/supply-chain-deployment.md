# Supply chain and deployment audit

Audit the candidate that will actually ship: source revision, resolved dependencies, generated artifacts, containers and deployment configuration as applicable. Check the intended source-to-build-to-release chain, including artifact digests, independent approval and the identity allowed to promote it.

Inspect dependency provenance, lockfiles, lifecycle scripts, registry/source redirection, vulnerable transitive packages and install-time privilege. Review scanner versions, rules/database freshness and failures. A dependency scan covers known advisories, not application authorization or unknown defects. Do not hide unfixed vulnerabilities or silently convert a failed lookup into an empty result.

Inspect workflow events, checked-out refs, untrusted pull-request inputs, expression-to-shell interpolation, token permissions, action pins, caches and artifact producer identity. Separate analysis/build from jobs receiving deployment credentials or OIDC authority. Never execute candidate install/build scripts while holding destination credentials. Treat caches and downloaded artifacts as untrusted until their provenance is checked.

The pre-deployment gate must be an enforced dependency, apply to every promotion candidate and bind evidence to the exact revision/artifact, skill revision and current workflow attempt. Recheck the candidate before credential acquisition. Skipped, cancelled, missing, malformed or stale audit evidence must block deployment. A prior commit's green status and a prose statement in a skill are insufficient.

For cloud deployment, check these in the project's IaC and, only when authorized, the live configuration:

| Surface | Security question |
| --- | --- |
| Identity | Are roles least-privilege, without wildcard actions or resources? Is cross-account and service trust conditioned? Can a role pass or create a more powerful one? |
| CI federation | Does OIDC trust restrict issuer, audience and subject to the intended repository and branch or environment? Are long-lived keys absent? |
| Storage and network | Is public access blocked unless intended? Are origins reachable only through the edge? Are administrative ports and databases private? |
| Secrets and keys | Are secrets outside images, build arguments, IaC state and logs, with scoped key policies and rotation? |
| Edge and cache | Can an authenticated response enter a shared cache? Is the cache key safe against poisoning? |
| Detection and recovery | Are audit logs on and protected from the workload identity? Are backups isolated and restore tested? |

Keep reports appropriately private and redacted. Record the threshold, unresolved findings and any narrowly approved, expiring exception in the project's trusted policy; do not let a model grant itself an exception. Distinguish locally validated workflow code from installed remote workflows, configured secrets, branch protection and successful production execution.
