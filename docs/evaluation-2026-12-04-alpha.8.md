# Rendered layout review

Version `0.1.0-alpha.8` makes spacing within and between groups, alignment, and reflow explicit in `jodaris-design`. The layout checks use the project's existing design system. The source register credits Dick Wu's review method and Emil Kowalski's typography guidance, with a direct link from the skill to Apple's Human Interface Guidelines.

## Browser comparison

Rendered the `design-layout` settings fixture with Chromium 158.0.8127.108 on macOS arm64. The original deliberately shifts the heading, adds extra space before the final panel, and keeps the toolbar on one line. The corrected copy removes the heading offset and extra panel margin, and lets the toolbar, action group and long button labels wrap. Both copies use the same text, actions and styling.

| Viewport and root text size | Heading offset, original → corrected | Panel gaps, original → corrected | Horizontal page overflow, original → corrected |
| --- | --- | --- | --- |
| 960 px at 100% | 12 → 0 px | 24 / 44 → 24 / 24 px | 0 → 0 px |
| 360 px at 100% | 12 → 0 px | 24 / 44 → 24 / 24 px | 200 → 0 px |
| 360 px at 125% | 15 → 0 px | 30 / 55 → 30 / 30 px | 325 → 0 px |

Inspected the default-text screenshots at both widths. Measured the toolbar, heading and panel bounds at all three sizes and confirmed both corrected actions stay inside the viewport. This fixture verifies layout and covers a single browser engine.

## Model checks

Codex CLI 0.170.0 ran `gpt-6.2-sol` with low reasoning effort, a read-only workspace and local project-skill discovery. The `alpha.7` and `alpha.8` versions ran the same `design-layout` prompt and fixture once each. Both loaded `jodaris-design`, passed manual review against the case criteria, and distinguished provided measurements from their own source inspection. One run of the existing `design-review` case with `alpha.8` also passed manual review. It found the missing dialog semantics and name, focus handling, close control semantics, and persistent input label.

The two layout reviews establish coverage of this fixture with one run per version. Installed-plugin behavior and broader model performance remain unverified. The Claude Code 2.1.331 model eval requires a signed-in session.

## Source checks

Manifest generation and generated-output verification, source structure and report tests, offline JSON Schema validation from the cached environment, and fixture shell syntax all passed. Strict Claude plugin validation passed with the existing missing-icon warning. The installed Codex copy reports `0.1.0-alpha.6`. Refresh remains an owner step under the maintainer workflow.
