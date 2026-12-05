---
type: regex
target: trace
pattern: '"name"\s*:\s*"Skill"\s*,\s*"input"\s*:\s*\{[^{}]*"skill"\s*:\s*"(?:jodaris:)?jodaris-security"'
match: contains
arm: with-only
---
