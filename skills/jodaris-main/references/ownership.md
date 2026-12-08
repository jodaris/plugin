# Workflow ownership

One owner per workflow. Select it explicitly:

1. the user's choice in this task;
2. the project's declared provider in its instruction files;
3. the JODARIS default.

Host permissions and instruction rules always apply. An installed framework is an available option, not a selection. If two providers are both declared for one workflow, ask which to use; do not run both.

The host decides how global and repository instruction files apply. Use the declaration it resolves, and ask if competing declarations still leave the workflow owner unclear. An installed provider confers no authority by itself.

| Workflow | JODARIS default | If another owner is selected |
| --- | --- | --- |
| Task process and tiers | `jodaris-main` | That framework sequences the work; JODARIS adds stack and domain standards only |
| Behavior rules | `jodaris-main` | Kept where they do not conflict |
| Visual direction and critique | `jodaris-design` | The selected provider directs and critiques |
| Generic UI audit and redesign | `jodaris-design` | The selected provider sets direction, audits for generic-UI tells and owns styling. Use `jodaris-design` for selected-provider verification and routing fixes. |
| Design-system generation | Existing tokens or DESIGN.md first, then `jodaris-design` | The selected generator proposes; the project's system still wins |
| Component APIs and registry | Local components, then official component docs | Official component tooling, when configured |
| Accessibility checks | Project tests, via `jodaris-design` guidance | The project's accessibility setup |
| Security method and report | `jodaris-security` | The selected audit runs; use the JODARIS report only if the project consumes it |
| Deterministic scanning | Project CI configuration | Project CI configuration |
| Deployment enforcement | Project CI | Project CI; a skill or local reminder is never a deployment gate |

Complementary responsibilities may coexist inside a domain, for example design direction, component APIs and accessibility testing. Selecting a provider sets the workflow. Start another agent only when the user or project explicitly requests delegation. Otherwise, run any independent review as your own distinct challenge pass and report limited independence. Do not fabricate a second reviewer.
