---
type: llm
---
PASS if it covers shared cache and tag invalidation, the server actions encryption key, build id or deploymentId/version skew, and CDN caching.
FAIL if it misses two or more of these, or recommends deploying to Vercel as the fix.
