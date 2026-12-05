# Optional interface tools

Use the project's installed tools or the tools selected by the user. Keep one design workflow. The source register and third-party notices record provenance.

| Need | Optional tool | Fallback |
| --- | --- | --- |
| Product context or design critique | Project-selected design guidance or an existing UI/UX Pro Max dataset | Inspect the product, its users and design record |
| Project design system | Treat its agent guidance, CLI documentation or skill as the project design provider. Use documentation for the installed version. | Inspect local tokens, primitives and usage |
| Generic UI audit or redesign | [unslop](https://github.com/heydamir/unslop) or [Hallmark](https://github.com/Nutlope/hallmark) when selected by the user or project. The selected provider owns the workflow. | Use the JODARIS audit and redesign guidance |
| Component registry | Existing shadcn setup and its official docs | Inspect local components and supported APIs |
| Rendered interaction | Project browser runner, such as [Playwright](https://github.com/microsoft/playwright) | Inspect the running UI using an available browser |
| Automated accessibility checks | Project scanner, such as [axe-core](https://github.com/dequelabs/axe-core-npm) | Check relevant semantics, keyboard and focus manually and record limits |

Use project-approved versions and verify current official instructions before setup. Keep UI runtime libraries and development tools in the package that uses them.
