# C0NSEN7 → nyx.runs-on.dev — migration record

Status: **live, canonical metadata retargeted, deploys reproducible from git**. Completed 2026-11-17.
Operating instructions — architecture, deploy steps, rollback, CI setup — are in
[`DEPLOYMENT.md`](./DEPLOYMENT.md).

## Production stack

| Item | Value |
|---|---|
| Source repo | `Nyx-0s/c0nsen7-xyz` (private), branch `main` |
| Vercel project | `prometheus` — `prj_RaFGckd5zv6tX6crDJyTdWzYzkd7`, team `ducky-m0m0s-projects` (`team_fh81TYh1AFIFJpBnyecfA4Rl`) |
| Production URL | `https://nyx.runs-on.dev` (canonical) |
| Also serving this build | `https://www.c0nsen7.xyz` (same deployment, canonical tag points at nyx) |
| Apex behaviour | `https://c0nsen7.xyz` → 307 → `www.c0nsen7.xyz` — unchanged, no DNS touched |
| Framework | Next.js 15, single route `/`, fully static prerender |
| Untouched | `mellenth.tech` (project `mellenth`, DNS at `ns1-4.dns.host`) |

## Source of truth

The live site was originally uploaded through the Vercel CLI (`source: cli`); there was no git
source for it, and `Nyx-0s/Prometheus` (the previously linked repo) holds a different application.
Rebuilding from that repo would have replaced the portfolio.

Recovery result: `components/`, `scene/`, `shaders/`, `data/`, `hooks/`, `lib/` and `next.config.mjs`
existed intact. Three entry points were missing and were reconstructed from the deployed artifact
and its served stylesheet:

- `app/layout.tsx` — root layout and metadata (retargeted to `nyx.runs-on.dev`)
- `app/page.tsx` — renders `<Experience />`
- `app/globals.css` — 13.5 KB of custom CSS recovered from the production stylesheet

Verification against the previous production build: identical rendered text (only `<title>`
changed, as intended) and all 78 CSS class names identical.

**Do not deploy `Nyx-0s/Prometheus`** — it is a different app and would overwrite the portfolio.

## Deployment workflow

Production is built from `main` of `Nyx-0s/c0nsen7-xyz`. The supported deploy is run from a
maintainer machine that holds a Vercel session:

```bash
npm ci && npm run build
npx vercel deploy --prod --yes
# then assign the hostnames to that deployment (next section)
```

`.github/workflows/deploy.yml` automates the same chain (`npm ci` → `npm run build` →
`vercel deploy --prod` → assign hostnames) and is triggered manually from the Actions tab.
It is **not** triggered by push: it needs a Vercel personal access token in the
`VERCEL_TOKEN` secret, and the session credential minted by `vercel login` is an expiring
token that CI cannot refresh. Create one at `vercel.com/account/tokens`, store it in the
repository secrets, and the workflow becomes a one-click deploy.

The hostname assignment step is required: this project's domains are pinned to specific
deployments and do **not** follow `vercel deploy --prod` on their own. The workflow assigns
`nyx.runs-on.dev` and `www.c0nsen7.xyz` to the new deployment via the Vercel alias API.
The apex `c0nsen7.xyz` is deliberately not assigned, so its 307 to `www` stays intact.

Repository secrets (Settings → Secrets → Actions): `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`
are already set; `VERCEL_TOKEN` currently holds a session token that has expired and must be
replaced with a personal access token. No runtime environment variables are needed — the
site is static.

## Metadata

`<title>` `C0NSEN7 — Aryan Ahlawat` (the old TLD was hardcoded in the previous title),
`rel=canonical` and `og:url` → `https://nyx.runs-on.dev`, `og:site_name` `C0NSEN7`,
`robots: index, follow`. Brand link and contact channel now point at the new domain; the visible
wordmark `C0NSEN7.XYZ` is left as the identity.

Added after the migration: a 1200×630 card image (`public/og.png`, `twitter:card`
`summary_large_image`), and generated `robots.txt` + `sitemap.xml` pointing at the canonical
host. `DEPLOYMENT.md` documents the indexing model, including the legacy-host `noindex`.

## Rollback

The deployment that was live before the migration is still retained and can be restored:

```bash
# list production deployments
npx vercel ls prometheus --prod

# put the previous build back on both hostnames
ID=dpl_4p8H3kkkn2yBpqJ5JHx4GGSPvqEo   # original pre-migration build
curl -X POST -H "Authorization: Bearer $VERCEL_TOKEN" -H "Content-Type: application/json" \
  -d '{"alias":"nyx.runs-on.dev"}' \
  "https://api.vercel.com/v2/deployments/$ID/aliases?teamId=team_fh81TYh1AFIFJpBnyecfA4Rl"
curl -X POST -H "Authorization: Bearer $VERCEL_TOKEN" -H "Content-Type: application/json" \
  -d '{"alias":"www.c0nsen7.xyz"}' \
  "https://api.vercel.com/v2/deployments/$ID/aliases?teamId=team_fh81TYh1AFIFJpBnyecfA4Rl"
```

Or revert the offending commit and push — CI redeploys the previous state.

`c0nsen7.xyz` DNS and its hosting configuration were never modified, so the old domain keeps
serving whatever build is assigned above.

## Known limitations

1. `/audio/score.mp3` returns 404 by design. `lib/audio.ts` probes the path and falls back to
   its synthesised WebAudio choir when no recording is present; no deployment has ever
   contained that file. Drop a licensed recording at `public/audio/score.mp3` to use one.
2. TLS on `nyx.runs-on.dev` is the `runs-on.dev` registry wildcard (`*.runs-on.dev`, valid to
   2027-01-30), not a Vercel-issued per-hostname certificate. A dedicated certificate was
   refused (`403 — You don't have permissions to access runs-on.dev`) because the apex is owned
   by another Vercel team. Serving is verified over TLS; renewal depends on that registry.
3. Vercel's native GitHub linkage is not attached: the project is flagged `sourceless` and
   the link API returns `repo_not_found` for `c0nsen7-xyz` even though the GitHub App has
   access to all repositories. Connecting it from the Vercel dashboard
   (Project → Settings → Git → Connect Git Repository) would make Vercel build on push
   directly and remove the need for the Actions workflow.
