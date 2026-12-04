# Stack profiles

Profiles add conditional guidance. They carry no product architecture, business rules, credentials or deployment policy; those stay in the project.

Detect at the package that owns the changed file. Walk up from that file to the nearest manifest, then check the workspace root only for shared tooling. Prefer the lockfile's resolved version over the manifest range. Never apply one package's profile to its neighbours.

| Evidence in the owning package | Profile |
| --- | --- |
| `next` dependency | [Next.js](nextjs.md); interface work also uses `jodaris-design` |
| `react` without `next` | React guidance in `jodaris-design` |
| `components.json` | shadcn guidance in `jodaris-design` |
| `cdk.json`, SAM/CloudFormation templates, `*.tf`, AWS SDK | [Cloud](cloud.md), AWS section |
| Azure or Google Cloud SDK or IaC provider | [Cloud](cloud.md), neutral section only in v0 |
| `electron` dependency | [Desktop](desktop.md), Electron |
| `src-tauri/`, `tauri.conf.json` | [Desktop](desktop.md), Tauri |
| Model SDK, prompt files, vector store | [AI engineering](ai-engineering.md) |

If evidence conflicts, say which signal you used. If the version matters and cannot be established, say so before relying on version-specific behaviour. No matching profile means using the general guidance, not the closest profile.
