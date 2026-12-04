---
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---
Our order service runs on Lambda behind SQS and writes to RDS Postgres. Under load we see duplicate orders and exhausted database connections. What should we change in the design?
