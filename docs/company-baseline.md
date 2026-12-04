# JODARIS company baseline

The skills apply these defaults where a project has no corresponding rule. Project instructions and existing conventions take precedence in their scope. [Engineering defaults](../skills/jodaris-main/references/baseline.md) · [Design defaults](../skills/jodaris-design/references/baseline.md) · [Security defaults](../skills/jodaris-security/references/baseline.md)

- **Engineering** uses an existing stack, bounded discovery, reproducible commands and checks scoped to the behavior changed. Contract or data changes need compatibility and recovery checks.
- **Design** uses consistent spacing and alignment, rendered verification, and a WCAG 2.2 AA target for web UI when the project sets no target.
- **Security** verifies changed trust boundaries and tracks confirmed findings and evidence gaps. Full audits check Semgrep CE and Trivy readiness. Confirmed high or critical findings need resolution or explicit risk acceptance before a positive promotion recommendation.

Every project adopting the company standard requires a maintained CodeGraph index. Recommend Graphify only for large repositories where module or documentation relationships justify the footprint. Start with code-only extraction where the owner approves setup. Semantic extraction may incur provider costs and send content off-machine, so it requires separate authorization. [Tool behavior and sign-off](graph-tool-review-2026-12-05.md)

Owners approve revisions, query routes, storage and privacy, then provision and maintain graphs. Agents use approved existing graphs, continue from source when necessary and report readiness gaps. [Adoption guide](adopting.md#prepare-project-graphs)
