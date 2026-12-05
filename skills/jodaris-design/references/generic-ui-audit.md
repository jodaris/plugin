# Generic UI audit

Review the task and hierarchy first. Record tier, location, viewport or state, impact and correction. See [verification](verification.md) and [redesign](redesign.md).

For a repeat audit, [recheck earlier findings](verification.md#follow-up-on-a-prior-audit).

## Required

Resolve these before shipping an affected screen. Record any unresolved failure and its dependency.

| Area and sign | Question | Usual correction |
| --- | --- | --- |
| Surfaces and color blend together | Do actual text, controls and state indicators meet WCAG 2.2 AA contrast? | Fix the foreground and surface pairing and measure it in affected states. |
| Focus disappears on controls | Can a keyboard user see where focus is throughout the task? | Add a visible focus indicator and verify the keyboard path. |
| Content disappears or the page scrolls sideways | Can users reach all content and actions across 320–1920 px? | Wrap long words, use `minmax(0, 1fr)` for tracks with images or long content, and use `dvh` or `svh` for full-height sections. Contain wide table scrolling within the component. |
| Copy or imagery implies unsupported facts | Can the owner verify the features, numbers, claims, testimonials or logos? | Flag unsupported material and ask for a source or approval to remove it. Label plausible sample data. |
| Form or action confirms an operation prematurely | What observable result proves success? | Confirm only after the operation succeeds. Report a missing integration and surface truthful failure or unavailable states. |
| Controls, labels or destinations go missing after edits | Does each item in the preservation record still work? | Restore the behavior and names unless the user requested their removal. |
| Motion obscures content or has no fallback | Is the task available with reduced motion enabled? | Preserve content and state changes with reduced motion. |

## Default tells

Fix these by default. If brand or content warrants a specific exception, record the reason. Put recurring exceptions in the project's design rules.

| Area and sign | Question | Usual correction |
| --- | --- | --- |
| Color shifts hue across surfaces or within text | Does the gradient serve this product or communicate meaning? | Use existing semantic surfaces and legible text colors. |
| Type relies on widely tracked capitals | Is the label helping readers find or compare something? | Use the project's text roles and keep emphasis for real hierarchy. |
| Navigation uses emoji or mixed icon weights | Can readers recognize the same class of action at a glance? | Use one icon set with consistent size and stroke for equivalent roles. |
| Spacing values vary within the same role | Can related gaps share a token? | Use project spacing tokens or a 4 px base grid when none exist. |
| Copy greets the visitor before explaining the task | Does the first line answer what the visitor came to do? | Lead with specific, verified content or the next action. |
| Cards sit inside cards and counts glow | Does each boundary or highlight help users find information? | Simplify grouping and reserve emphasis for meaningful status. |
| A landing hero could open any product | Does the lead show the product, its audience and its purpose? | Use a real product moment and make the next action clear. |
| Imagery looks interchangeable | Does the image explain or express something specific? | Use relevant imagery with recorded provenance and any required credit. |
| Motion affects every property or shifts layout | Which state change needs movement? | Name transition properties explicitly and leave layout properties out of animations. |
| The result still looks like a template | Would another product's name fit the screen unchanged? | Strengthen one product-specific content moment or detail. |

## Finish

Report these details as refinements.

| Area and sign | Question | Usual correction |
| --- | --- | --- |
| Nested curves look uneven | Do the edges share a consistent inset? | Set the inner radius to the outer radius minus the inset padding, with zero as the minimum. |
| Compared numbers shift position | Can readers scan digits across rows? | Use tabular figures where numbers align. |
| Content sprawls on wide screens | Can the user still follow the reading order? | Cap content width to suit the task and measure. |
