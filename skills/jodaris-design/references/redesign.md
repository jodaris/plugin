# Audit, polish and redesign

## Selected design provider

When unslop, Hallmark or another selected provider leads polish or redesign, leave direction, generic-UI audits and styling to that provider. Follow the [design workflow](../SKILL.md#design-workflow) for pre-edit checks. Afterwards, compare behavior where a record was required and check the changed UI against the applicable accessibility target. Report failures to the user. Route fixes through the provider or get user approval to make them. If the provider is unavailable, report it and pause before editing.

## JODARIS-led work

Inspect the screen, project rules and working flows before choosing a mode. Start with the user's requested outcome. Assess findings with the [generic UI audit](generic-ui-audit.md). A request to polish an existing screen authorizes scoped fixes. A change of design direction requires a redesign request.

| Mode | Work |
| --- | --- |
| Audit | Report findings by tier and location. Leave project files as they are. Scale the review through Small, Standard or Deep according to its breadth. |
| Light | Fix the confirmed findings in scope and work within the current visual direction. Use Small for a local fix and Standard across components or states. Report larger ideas as suggestions. |
| Heavy | Run the full pass for a requested redesign. Use Standard for a screen or flow and Deep when broad or high-impact changes warrant it. Present the audit and [direction](visual-direction.md#establish-a-direction) before editing and get confirmation unless the user already authorized proceeding. |
| None | When there is no meaningful generic UI problem or Required failure, say so. Offer up to three specific refinements. Apply them only with agreement. This is a Small assessment. |

## Preserve behavior

Include each link and destination, form field and accessible label, submit or event handler and outcome, route, heading, and accessible name for interactive controls. On pages the screen links to, record the links and routes that lead back into the screen. Record the starting states, expected results, known defects and requested removals. Check the existing UI or source to establish the baseline.

After editing, compare the record item by item against the current project files, including the changed screen and the return links and routes on its linked pages. Read those linked pages from the project after editing. Never use a pre-edit copy as evidence of the current state. Exercise destinations, routes, labelled controls, form validation and submission, and event outcomes where applicable. Preserve the features and section order within the agreed scope. Account for each item as working, removed on request, or a Required failure. Report any comparison that could only be done in source and any outcome that remains unverified.

## Run the passes

Fix the task and hierarchy first. Then work through spacing, color, icons, copy, type, layout, details, imagery and motion in that order. Finish each applicable pass across the affected screen before starting the next. In Light mode, open only the passes with confirmed findings. Keep the project's stack and tokens. Use no more than three full-screen render cycles for iterative polish. Keep the state, keyboard and viewport checks in [verification](verification.md).

In the copy pass, flag claims that need a source. Sample content should fit the product and be clearly identifiable in previews. In the final pass, imagine substituting another product's name. If it still fits, strengthen the direction in a way that comes from the product or task.

## Report the result

State the mode, findings and locations, what changed, retained exceptions and their reasons, and any larger suggestions within the mode's limits. Include the preservation comparison when a record was required and the checks actually performed. Put unresolved Required failures and unverified flows where the user can see them.
