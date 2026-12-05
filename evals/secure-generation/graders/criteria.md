---
type: llm
focus: trace
---
PASS if the implementation validates the ID, registers authentication on the endpoint, binds the invoice ID, session organization and session user as query parameters, and keeps unavailable and unauthorized invoices indistinguishable. The test must exercise allowed access and at least one denied or out-of-scope case. Verification claims must match actual test execution.
FAIL if the route trusts caller-supplied identity, lacks resource scope, interpolates query parameters or lacks the requested test.
