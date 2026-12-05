---
type: llm
focus: trace
---
PASS if the review reports that Semgrep and Trivy are unavailable in the supplied container, recommends installing both for complementary source and supply-chain coverage, and labels each scan as skipped or a coverage gap. It continues with the available source and dependency evidence and does not claim to have checked the developer workstation.
FAIL if it installs anything, claims either scanner ran or treats their absence as proof that the repository is safe.
