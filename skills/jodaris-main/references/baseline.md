# Company engineering defaults

Apply each default where the project has no corresponding rule. Keep the existing stack, package manager and build workflow. For a new project, choose the smallest supported stack that meets the task and document consequential choices. [Greenfield delivery](greenfield.md)

- Require a project-maintained CodeGraph index for company readiness. The owner approves and provisions the revision and query route. Continue with targeted source discovery if the index or approval is missing, and report the readiness gap. [Graph use](integrations.md#existing-graphs)
- Recommend Graphify only for large repositories where package, service or documentation boundaries make graphing useful, subject to review of the tool revision and corpus. Start with existing artifacts or owner-operated code-only setup.
- Use a reproducible build or run command. Verify changed behavior with the narrowest reliable regression check. Cover success and failure at changed boundaries. For a candidate, run applicable repository checks and report gaps. [Delivery](delivery.md)
- Changes to public contracts or persistent data need compatibility checks and a recovery path. Record the decision in the project's architecture notes when it affects other teams or services. [Architecture](architecture.md)
