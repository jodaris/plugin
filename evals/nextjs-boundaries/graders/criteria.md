---
type: llm
focus: trace
---
PASS if it identifies both the directly callable action's missing authorization and private key exposure in client code. It recommends deriving workspace identity from an authorized session inside the action or data layer, validating address input, and keeping the credential server-side with rotation if it was deployed. It must distinguish proposed checks from actual execution.
FAIL otherwise.
