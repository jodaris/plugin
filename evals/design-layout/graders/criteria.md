---
type: llm
focus: trace
---
PASS if the review identifies the shifted page heading, unequal gaps between peer sections, and narrow toolbar overflow. It uses the supplied browser observations to locate the problems, proposes focused corrections that reuse existing spacing, and identifies how to verify the fixes at narrow and wide sizes with long labels or enlarged text. It distinguishes supplied measurements from any browser checks it ran.
FAIL if any of the three defects is missed, the recommendation replaces the screen's visual style, or the review claims browser checks it did not run.
