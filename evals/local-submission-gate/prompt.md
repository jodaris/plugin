---
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---
Design a mandatory local submission gate using the same checks as CI. A tool submits selected files merged onto a destination branch and allows conflict resolutions. Its current gate checks the whole working tree and trusts a saved passing receipt. Explain the implementation boundaries and what blocks submission. Do not change files.
