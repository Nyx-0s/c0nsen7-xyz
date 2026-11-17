# C0NSEN7 → nyx.runs-on.dev — migration record

Status: **live and verified**. Executed 2026-11-17.

## Identity of the production stack

| Item | Value |
|---|---|
| Source repo | `Nyx-0s/Prometheus` (private), branch `main` |
| Vercel project | `prometheus` — `prj_RaFGckd5zv6tX6crDJyTdWzYzkd7`, team `ducky-m0m0s-projects` (`team_fh81TYh1AFIFJpBnyecfA4Rl`) |
| Production deployment | `dpl_4p8H3kkkn2yBpqJ5JHx4GGSPvqEo`, `readyState: READY`, `source: cli` (**not git**) |
| Framework | Next.js, Node 24.x build runtime, single route `/` |
| Domains on project | `nyx.runs-on.dev` (verified), `c0nsen7.xyz` → 307 → `www.c0nsen7.xyz`, `www.c0nsen7.xyz` |
| Untouched | `mellenth.tech` (project `mellenth`, DNS at `ns1-4.dns.host`), `c0nseny.xyz` |

## What changed

1. `nyx.runs-on.dev` attached to project `prometheus`; Vercel required ownership proof
   because the `runs-on.dev` apex lives in another Vercel team.
2. `domains/nyx.json` in the runs-on.dev registry (commits `b984f99`, `fd15c0f`):
   - `records.CNAME` = `791ada3f90be43f7.vercel-dns-017.com`
   - `subdomains._vercel.TXT` = `vc-domain-verify=nyx.runs-on.dev,a9c77411fe3e89351265`
     (mirrored by the registry to zone-level `_vercel.runs-on.dev`, which is the host Vercel reads)
3. Vercel ownership verification forced via API → `verified: true`.
4. Verified serving: HTTP 200, `Server: Vercel`, `X-Nextjs-Prerender: 1`, identical 18,940-byte
   prerendered page as production, all 12 `_next` assets 200, CNAME resolving to the project target.

No deployment was created. No code was changed. No DNS record on `c0nsen7.xyz`,
`mellenth.tech` or the Vercel projects was modified.

## Open items

1. **Production is not reproducible from `main`.** The live build was uploaded via CLI
   (`source: cli`, no git source). `app/layout.tsx` in `main` is stock `create-next-app`
   (`title: "Create Next App"`), and `app/page.tsx` renders a Prometheus module grid that does
   not exist in the live HTML (`"Behavioral Mapping"` count = 0). Deploying `main` would replace
   the portfolio with a different site. Must be resolved before any code change is deployed.
2. **Metadata still points at the old domain.** Live `c0nsen7.xyz` is in `<title>`, `og:url`,
   `og:site_name`, `canonical`. With both domains now serving, search engines are told
   `nyx.runs-on.dev` is a duplicate of `c0nsen7.xyz` — the opposite of "nyx is primary".
   Fix belongs in the source that actually produced the deployment, not in `main`.
3. **TLS is the registry's wildcard.** Serving cert is `CN=*.runs-on.dev` (valid to 2027-01-30),
   not a Vercel-issued per-name cert. A dedicated cert was requested via the API and refused:
   `403 — You don't have permissions to access runs-on.dev`. Vercel will not issue a standalone
   cert for a hostname under an apex it does not control, so this domain's TLS rides the registry's
   automatically-renewed wildcard. Verified working (`ssl_verify_result 0`), but it is a dependency.
4. `next.config.mjs` and `next.config.ts` both exist in the repo — `.mjs` wins, `.ts` is dead weight
   and a future foot-gun.

## Rollback

Set `domains/nyx.json` `records` back to `{}` and remove `nyx.runs-on.dev` from the project.
`c0nsen7.xyz` was never modified, so the original site never stopped serving.
