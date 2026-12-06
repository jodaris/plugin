# Exact candidate validation

When a local submission gate is required, share the validation recipes and runtime versions with CI. Include affected consumers, production builds, artifact checks and scanners required by project policy. Review what must run on a specific platform.

Run the required checks on the exact proposed tree and destination base in an isolated checkout for every submission attempt. Selected files and merge resolutions can differ from the developer's working tree. Preserve their files, index and refs. A saved receipt or cached result never replaces required checks. The user can write the record, and scanner data can change even when the tree and base match. Required failures and missing tools block the gate.

Keep independent remote verification, platform jobs and approval. A local receipt records local work only and never counts as remote evidence. Run candidate code without deployment credentials.
