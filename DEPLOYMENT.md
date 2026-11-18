# Production architecture and deployment

Operating reference for the C0NSEN7 portfolio. History of the move to
`nyx.runs-on.dev` is in `MIGRATION.md`.

## Architecture

```
Browser
  │
  ├─ https://nyx.runs-on.dev ────────┐
  ├─ https://www.c0nsen7.xyz ────────┤   same deployment, identical bytes
  └─ https://c0nsen7.xyz ──307──▶ www┘
                                      │
                              Vercel project `prometheus`
                              prj_RaFGckd5zv6tX6crDJyTdWzYzkd7
                              team ducky-m0m0s-projects
                                      │
                              prebuilt static output (Next.js 15)
                                      ▲
                    GitHub Actions / CLI deploy
                                      ▲
                        github.com/Nyx-0s/c0nsen7-xyz (private, main)
```

| Layer | Detail |
|---|---|
| Source | `Nyx-0s/c0nsen7-xyz`, private, production branch `main` |
| Build | Next.js 15, App Router, single route `/`, fully static (`○ /` prerendered) |
| Runtime | No server functions, no cron, no background jobs, no environment variables |
| Hosting | Vercel project `prometheus` (`prj_RaFGckd5zv6tX6crDJyTdWzYzkd7`) |
| Domains | `nyx.runs-on.dev` (canonical), `www.c0nsen7.xyz`, apex `c0nsen7.xyz` → 307 → www |
| DNS | `nyx` via the `runs-on.dev` registry (CNAME + `_vercel` TXT); `c0nsen7.xyz` at GoDaddy pointing at Vercel |
| TLS | Vercel-issued for `www.c0nsen7.xyz`; `nyx` rides the `*.runs-on.dev` wildcard (expires 2027-01-30) |
| Assets | `/_next/static/*` served `cache-control: public, max-age=31536000, immutable` |

### Why hostnames are assigned explicitly

This project pins its custom domains to a **specific deployment** instead of
following `vercel deploy --prod`. A plain production deploy therefore builds and
uploads successfully but never becomes visible on the domain. Every deploy must
end with an alias assignment (`POST /v2/deployments/{id}/aliases`).

The apex `c0nsen7.xyz` is deliberately never assigned — its project-level 307 to
`www` must keep working.

### Audio

`lib/audio.ts` is a synthesised WebAudio choir (formant-filtered oscillators, no
samples). On first `Sound` enable it sends a `HEAD /audio/score.mp3` probe; if a
real recording is present it plays that, otherwise the synth plays. The probe's
404 in the console **is the designed fallback path**, not a missing asset — no
recording has ever been part of this project or any previous deployment.

To use a licensed recording later: drop it at `public/audio/score.mp3` and
redeploy. Nothing else changes.

## Deployment procedure

Requirements: Node 22, `npm`, and a Vercel session (`npx vercel login`).

```bash
cd <repo>
npm ci                  # reproducible install from package-lock.json
npm run build           # must succeed before anything is published
```

**1. Preview (never touches production)**

```bash
npx vercel deploy --yes
```

Previews sit behind Vercel Authentication. Inspect one with:

```bash
npx vercel curl <preview-url>          # returns the rendered HTML
```

**2. Promote to production**

```bash
NO_COLOR=1 npx vercel deploy --prod --yes
```

**3. Assign the live hostnames** (required — see note above)

```bash
TOKEN=$(node -e "process.stdout.write(JSON.parse(require('fs').readFileSync(require('path').join(process.env.APPDATA,'com.vercel.cli','Data','auth.json'),'utf8')).token)")
TEAM=team_fh81TYh1AFIFJpBnyecfA4Rl
ID=$(curl -s -H "Authorization: Bearer $TOKEN" \
  "https://api.vercel.com/v6/deployments?projectId=prj_RaFGckd5zv6tX6crDJyTdWzYzkd7&teamId=$TEAM&target=production&limit=1" \
  | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>console.log(JSON.parse(s).deployments[0].uid))")

for domain in nyx.runs-on.dev www.c0nsen7.xyz; do
  curl -s -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
    --data "{\"alias\":\"$domain\"}" \
    "https://api.vercel.com/v2/deployments/$ID/aliases?teamId=$TEAM" >/dev/null
  echo "$domain -> $ID"
done
```

**4. Verify**

```bash
curl -sI https://nyx.runs-on.dev | head -1                    # 200
curl -s https://nyx.runs-on.dev | grep -o '<title>[^<]*'      # C0NSEN7 — Aryan Ahlawat
curl -sI https://c0nsen7.xyz | grep -i location               # 307 -> https://www.c0nsen7.xyz/
```

A build only counts as live when the `_next/static` asset hashes on the domain
match the new deployment's.

## Automatic deployment (CI)

`.github/workflows/deploy.yml` performs the whole chain — install, build,
deploy, assign hostnames — but it needs a **Vercel access token** in the
`VERCEL_TOKEN` repository secret. The session credential produced by
`vercel login` is short-lived and CI cannot refresh it.

Current state: `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` are set; `VERCEL_TOKEN`
holds an expired session token, so the workflow is set to **manual dispatch**
rather than push-triggered — a push never leaves a red build behind.

To enable it:

1. `vercel.com/account/settings/tokens` → **Create**.
2. Name it (e.g. `c0nsen7-xyz-ci`), scope **Full Account** (team-scoped tokens
   are refused with `403`), expiration 1 year.
3. Vercel answers `403 challenge_required_email_otp` until the email
   verification step is completed — it sends a code to the account address.
4. Copy the token into GitHub → repository → Settings → Secrets and variables →
   Actions → `VERCEL_TOKEN`. The token is shown once; it never needs to appear
   in a chat or a file.
5. Switch the workflow trigger back to `push: branches: [main]`.

## Rollback

Any retained deployment can be put back on the domains with the same alias call:

```bash
# pre-migration build (original portfolio, before the reconstruction)
ID=dpl_4p8H3kkkn2yBpqJ5JHx4GGSPvqEo
```

Re-run the assignment loop above with that ID — no rebuild, no DNS change, and
`c0nsen7.xyz` keeps serving whatever is assigned.

## Boundaries

- `mellenth.tech` (project `mellenth`, `prj_lYvywTe9hrT8BfAFToSEqDf2o6m1`, DNS at
  `ns1-4.dns.host`) is a separate property. Never modify it from this repository.
- `Nyx-0s/Prometheus` is a different application. Deploying it to this project
  would overwrite the portfolio.
- `c0nsen7.xyz` stays registered with its current DNS and hosting configuration.
