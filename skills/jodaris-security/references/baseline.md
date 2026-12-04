# Company security defaults

Apply each default where project policy is silent. Work within the authorized repository, target and test scope.

- Scope review to the changed trust boundaries unless an audit is requested. Verify both allowed and denied behavior for changed authentication, resource access or tenant isolation. [Focused review](focused-review.md)
- For full audits and scanner readiness, check local Semgrep CE and Trivy. Recommend both for applicable coverage and record missing or unusable tools. Setup and configuration stay under the developer's control. [Scanner scope and readiness](tools-scope.md#local-scanner-readiness)
- Report confirmed findings separately from evidence gaps. Before recommending promotion, resolve confirmed high or critical findings or record the accountable owner's explicit risk acceptance. Surface unresolved coverage of a required control as a release decision. [Validation and reporting](validation-reporting.md)
