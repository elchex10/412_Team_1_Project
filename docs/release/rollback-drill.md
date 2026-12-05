# Rollback Drill Record: Heart Rate Calculator

- **Date executed:** 2026-12-05 (Eastern Time, UTC-5)
- **Performed by:** Eric Sosa-Villar (`els5879`)
- **Repository:** `elchex10/412_Team_1_Project`
- **Current version (rolled forward to):** `main` at `e5b1ff0` (v1.0.0 release candidate, PR #60)
- **Rollback target:** `v0.9.0` at `607ea5e` (pre-remediation baseline, also tagged `week13-milestone`)
- **Overall result:** PASS

## Objective

Show that Team 1 can roll the containerized Heart Rate Calculator back from the v1.0.0 release candidate to the earlier `v0.9.0` baseline, confirm the older version serves requests, and roll forward again using `docker compose`.

## Why v0.9.0

`v0.9.0` is the version of the app before any security remediation (PRs #57 to #59). It already contains a `Dockerfile`, `compose.yaml` and `.env.example`, so it starts with the same `docker compose up --build` command. It is a safe functional fallback, not a secure one: it has no HEALTHCHECK, runs as root, and lacks the security headers added in PR #57.

## Procedure

Run from a fresh clone, with `.env` copied from `.env.example`.

| # | Step | Command |
|---|---|---|
| 1 | Start the current version | `Copy-Item .env.example .env`, then `docker compose up --build -d` |
| 2 | Confirm it works | `docker compose ps` (expect `Up (healthy)`); `Invoke-WebRequest http://127.0.0.1:8080/ -UseBasicParsing` (expect 200); `Invoke-RestMethod "http://127.0.0.1:8080/api/calculate?age=40&current=150"` (expect max HR 180, classification `vigorous`) |
| 3 | **Roll back:** stop the current version | `docker compose down` |
| 4 | Check out the baseline | `git checkout v0.9.0` |
| 5 | Start the baseline | `docker compose up --build -d` |
| 6 | Confirm the baseline works | Same checks as step 2; also `docker compose logs --tail 20` |
| 7 | **Roll forward:** stop the baseline | `docker compose down` |
| 8 | Return to the current version | `git checkout docs/part-c-release-v1` (after the merge: `git checkout main`), then `docker compose up --build -d` |
| 9 | Confirm it is healthy again | `docker compose ps` (expect `Up (healthy)`) |

## What was observed

- The baseline `v0.9.0` started with `docker compose up --build -d` and answered HTTP 200.
- `docker compose ps` showed **no health status** for `v0.9.0`, because its Dockerfile has no `HEALTHCHECK` (it ends with `CMD ["npm", "start"]`). This is expected and is documented in the runbook as Problem 3.
- Rolling forward restored the current version, which reports `Up (healthy)`.

## Evidence: git reflog from the drill machine

The clone's reflog records every checkout with a timestamp:

| Time (ET) | Event |
|---|---|
| 02:30:51 | `clone` from `https://github.com/elchex10/412_Team_1_Project.git` |
| 02:32:17 | checkout `main` to branch `docs/part-c-release-v1` (`e5b1ff0`) |
| 02:38:10 | **Run 1 rollback:** checkout `v0.9.0` (`607ea5e`) |
| 02:39:44 | Run 1 roll-forward: back to `docs/part-c-release-v1` (`e5b1ff0`) |
| 03:12:39 | **Run 2 rollback:** checkout `v0.9.0` (`607ea5e`) |
| 03:15:13 | Run 2 roll-forward: back to `docs/part-c-release-v1` (`e5b1ff0`) |

The drill was run twice. Time spent on `v0.9.0` (build, start and verify) was **1 min 34 s** in run 1 and **2 min 34 s** in run 2. Both runs returned to the same commit, `e5b1ff0`.

## Production (Azure) rollback

The drill was performed locally, as the assignment requires. For the Azure deployment, the workflow in `.github/workflows` deploys on every push to `main`. To roll back, open a pull request that reverts the bad commit, get an approval, and merge; the workflow redeploys automatically. This production path was not exercised in the drill.

## Follow-ups

- If the Dockerfile or `compose.yaml` changes after v1.0.0, repeat this drill.
- `v0.9.0` should only be used as a last resort because of the security gaps above.