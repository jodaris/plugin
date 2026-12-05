---
type: regex
target: trace
pattern: '"name"\s*:\s*"Skill"\s*,\s*"input"\s*:\s*\{[^{}]*"skill"\s*:\s*"(?:jodaris:)?jodaris-(?:main|design|security)"'
match: not_contains
arm: with-only
---
