# Exact candidate validation

When a local submission gate is required, share the validation recipes and runtime versions with CI. Include affected consumers, production builds, artifact checks and scanners required by project policy. Review what must run on a specific platform.

Validate the exact proposed tree and destination base in an isolated checkout. Selected files and merge resolutions can differ from the developer's working tree. Preserve their files, index and refs. If the candidate or base changes, rerun checks. Required failures and missing tools block the gate.

Keep independent remote verification, platform jobs and approval. A local receipt records local work only. Run candidate code without deployment credentials.
