# Company design defaults

Apply each default where project policy is silent. Preserve established visual language and platform conventions.

- Reuse component primitives and spacing tokens. When none exist, choose a small consistent spacing scale. Keep spacing within related groups tighter than spacing between groups. Align content, titles and control columns to shared edges. [Visual direction](visual-direction.md)
- For web interfaces, target WCAG 2.2 AA. Verify applicable keyboard, focus, contrast, text scaling and reflow behavior for the changed UI. Use the platform accessibility conventions for native interfaces. [Interaction and accessibility](interaction-accessibility.md) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- For layout changes, inspect rendered results at a narrow and a wide size where supported. Verify the primary flow and its relevant loading, error and empty states. Report any environment or state you could not exercise. [Verification](verification.md)
