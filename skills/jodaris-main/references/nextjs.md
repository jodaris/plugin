# Next.js

Check the resolved `next` version, router (`app/` or `pages/`) and `next.config.*` first. Cache defaults, request APIs and file conventions differ between major versions; newer releases use `proxy` where older ones use `middleware`. Read the documentation for the installed version, which may ship inside the `next` package, before relying on specifics.

## Application code

- Keep components on the server by default. Place client boundaries at the interaction, and pass only serialisable, minimal data across them.
- Treat every server action and route handler as a public endpoint. Validate input and check authentication and resource authorization inside it, or in a server-only data access layer it calls. A page, layout or proxy check does not protect them.
- Return the fields the caller needs, not whole records. Mark secret-bearing modules `server-only`.
- `NEXT_PUBLIC_` values are inlined at build time and visible to everyone. Read server values at request time when one image serves several environments.
- State the caching intent for each data source: lifetime, invalidation trigger and whether it varies by user. Never place per-user data in a shared cache.
- Start independent requests together; place Suspense boundaries around slow parts.

## Self-hosting, including AWS

Vercel-specific deployment advice does not apply. Establish the hosting form first: a Node server or container (ECS, App Runner, EC2), an adapter on Lambda, or static export. Static export has no server features.

| Concern | Check |
| --- | --- |
| Output | `output: 'standalone'` for containers; copy `public` and `.next/static`, which it does not include by default |
| Several instances | Each has its own default cache. Configure a shared cache handler, set `cacheMaxMemorySize: 0` with it, and confirm tag invalidation reaches every instance |
| Server actions | Copies of one build share its generated key. If instances come from separate builds, set the same `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` at build time and store it as a secret; a shared key does not make different builds' actions compatible |
| Build identity | Build once and promote. If stages rebuild, set a stable `generateBuildId` |
| Version skew | Set `deploymentId`; keep previous static assets available during rollout |
| Images | Confirm the optimiser's CPU, memory and cache, or use an image service through a custom loader. Restrict remote patterns |
| CDN | Cache hashed assets immutably. Honour `Cache-Control` and `Vary` for pages, and never cache authenticated responses publicly. Check that all RSC-related headers and query strings reach the cache key |
| Streaming | Disable proxy buffering along the path; check load-balancer, CDN and Lambda streaming support |
| Shutdown | Handle SIGTERM, and make the drain period longer than in-flight work |
| Front door | Put a reverse proxy or load balancer ahead of the Node server for limits and malformed requests |

Verify with at least two instances: revalidate through one and read through the other, deploy a new build while a page is open, and exercise a server action across both.

Source: [Next.js self-hosting](https://nextjs.org/docs/app/guides/self-hosting), [data security](https://nextjs.org/docs/app/guides/data-security). Multi-instance settings checked against the v16.4.5 documentation.
