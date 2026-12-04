# Repository checks

`0.1.0-alpha.10` adds local and CI checks for generated manifests, plugin structure, eval structure, audit report validation and shell fixture syntax. The workflow uses SHA-pinned actions, read-only repository access and checkout without persisted credentials.

Node 25.4.0 passed the structure, report and strict-output schema checks on macOS arm64. The shell fixture syntax checks passed. GitHub-hosted execution remains pending publication. This checkpoint changes verification infrastructure and graders. Activation and quality measurements are tracked in [evaluation status](evaluation-status.md).
