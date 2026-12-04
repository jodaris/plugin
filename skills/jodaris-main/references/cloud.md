# Cloud

Read the project's infrastructure code and deployment policy first. Account layout, regions, naming and approval rules belong to the project. Never run a command that changes a live environment unless the task authorises that environment and action.

## Provider-neutral

- Change infrastructure through the project's IaC tool. Produce and read the plan or diff before applying; call out replacements and deletions.
- Give each workload its own identity with the actions and resources it uses. Prefer short-lived federated credentials to stored keys, including in CI.
- Keep secrets in a managed store, read at runtime, out of images, state output and logs.
- Separate environments by account, subscription or project where the project does so. Keep configuration explicit per environment.
- Block public access by default; expose deliberately. Encrypt in transit and at rest.
- Design for retry: timeouts, idempotency, dead-letter handling, quotas.
- Set log retention, budgets or alarms, and tags according to project policy. Note the cost driver of a new resource.
- Protect stateful resources against deletion, and confirm that a restore works.

## AWS

- **IaC:** detect CDK, CloudFormation/SAM or Terraform and stay with it. Review `cdk diff`, a change set or `terraform plan`. Logical ID changes can replace stateful resources.
- **IAM:** scope actions and resource ARNs; add conditions such as source account to service trust. Use roles and OIDC federation for CI, restricting the subject claim to the repository and branch or environment.
- **Secrets and configuration:** Secrets Manager for rotating secrets, SSM Parameter Store for configuration. Grant read per parameter path. Lambda environment variables are visible to anyone who can read the function configuration.
- **Compute:** Lambda for short event work (check timeout, concurrency, cold start, connection pooling to databases); ECS/Fargate for long-running or streaming services (health checks, graceful stop, autoscaling signal).
- **Storage and data:** S3 Block Public Access, with CloudFront origin access control for public assets. For DynamoDB, design from access patterns and use conditional writes; for RDS, plan connections, backups and upgrade windows.
- **Messaging:** SQS visibility timeout longer than processing, partial-batch responses, a dead-letter queue with an alarm.
- **Edge:** CloudFront with a managed certificate and WAF where warranted. Check cache keys before forwarding cookies or authorization.

For Next.js hosting, also read [Next.js](nextjs.md).

## Azure and Google Cloud

v0 has no dedicated profile. Apply the neutral section, check current official documentation for specifics, and say that provider-specific guidance was not available.
