Production Release Checklist

# Production Release Checklist

**Application:** Heart Rate Calculator
**Target release:** v1.0.0
**Release candidate:** `main` at `e5b1ff0` (PR #60) plus this pull request. `v1.0.0` is tagged on the merge commit of this pull request.
**Verification date:** December 5, 2026

| # | Item | How to check | Evidence |
|---|---|---|---|
| 1 | Clean-clone test passes | Clone into an empty folder, copy `.env.example` to `.env`, run `docker compose up --build`, reach the app on 127.0.0.1 | Passed. A fresh clone of `elchex10/412_Team_1_Project` was made on Dec 5, 2026 at 02:30 ET (recorded in the clone's git reflog), copied `.env.example` to `.env`, and built with `docker compose up --build -d`. The container reached `Up (healthy)` and the app answered HTTP 200 on `http://127.0.0.1:8080/`. |
| 2 | Evals and tests pass on main | Latest CI run is green; `test.yml` run on main is green; failing evals block merging | The `test.yml` workflow runs `npm ci`, `npm test`, and `python evals/run_evals.py` on Node.js 24 and Python 3.12, on pull requests targeting `main` and pushes to `main`. On `main` at `e5b1ff0`: 15 of 15 tests and 10 of 10 evals pass. With this pull request, which adds `test/disclosure.test.js`: 16 of 16 tests and 10 of 10 evals pass. |
| 3 | Security findings handled | Every Critical and High finding is fixed or has a written, owned reason; remediation log is complete | All eight peer findings (F-01 to F-08) were fixed and merged through PRs #57 (`ee5538a`), #58 (`8bfd093`) and #59 (`000c77f`). The extra Trivy findings (73, including 1 Critical and 36 High) were reduced to 0. Three ZAP warnings were accepted with a written reason and owner. See `docs/security/remediation-log.md` and ADR-0009. Regression checks are in `test/security.test.js`. |
| 4 | No secrets in the repo or images | Search the code and history for keys and tokens; confirm `.env` is ignored and `.env.example` has placeholders only | Verified that `.env` is excluded by `.gitignore` and `.dockerignore`. `git check-ignore .env` confirmed Git ignores it; `git ls-files .env` and `git log --all --oneline -- .env` returned no results. `.env.example` contains only `PORT=8080` and `NODE_ENV=production`. Docker image history showed only the intended application files being copied. Container inspection showed only expected environment variables, and `docker compose exec heart-rate-calculator` confirmed `.env` is absent from `/app`. |
| 5 | Version tagged | Annotated tag v1.0.0 on the release commit; v0.9.0 marks the pre-remediation state | `v0.9.0` is an annotated tag on commit `607ea5e` (the merge of PR #56, before any remediation), created Dec 5, 2026. The same commit also carries the tag `week13-milestone`. `v1.0.0` is created as an annotated tag on the merge commit of this pull request. |
| 6 | Release notes written | GitHub Release with what changed, known issues, and how to run it | https://github.com/elchex10/412_Team_1_Project/releases/tag/v1.0.0 |
| 7 | Health check and logs | Health URL answers; startup and errors are visible in `docker compose logs` | Passed. The health URL is `/` (the Docker server has no separate `/health` route). `docker compose ps` shows `Up (healthy)`, the request returns HTTP 200, and `docker compose logs` shows `Heart Rate Calculator listening on port 8080`. |
| 8 | Rollback drill performed | You actually did it, and it worked | Performed Dec 5, 2026 by Eric Sosa-Villar: rolled back from `main` (`e5b1ff0`) to `v0.9.0` (`607ea5e`) and forward again with `docker compose`. Result: pass. Details and git reflog evidence in `docs/release/rollback-drill.md`. |
| 9 | Runbook exists | One page | `docs/release/RUNBOOK.md` |
| 10 | AI risk register exists | One page | `docs/governance/risk-register.md` |
| 11 | README matches reality | A teammate follows only the README and succeeds | Passed. A teammate followed the README to set up and run the application successfully on 12/4/26. The README was revised in this pull request to add Docker instructions and replace the `/health` reference with `/`, matching the runbook. |
| 12 | User-facing disclosure | The app tells users it is automated, may be wrong, and how to reach a human | Passed. The page footer states the tool is automated, that results are estimates, may be inaccurate and are not medical advice, and links to the project repository to reach the team. `test/disclosure.test.js` enforces it. The README repeats the notice and lists team contacts. |

Application: Heart Rate Calculator

Target release: v1.0.0

Release candidate: 000c77f

Verification date: December 4, 2026



|#|Item|How To Check|Evidence|
|-|-|-|-|
|1|Clean-clone test passes|Clone into an empty folder, copy<br />.env.example to .env, run<br />docker compose up --build,<br />reach the app on 127.0.0.1|Passed. Record the successful Docker startup, healthy status, and HTTP 200 response.
|2|Evals and tests pass on main|Latest CI run is green, GitHub Actions test.yml run on main is green; failing evals block merging|The GitHub Actions test.yml workflow runs npm ci, npm test, and python evals/run\_evals.py on Node.js 24 and Python 3.12. The workflow is configured to run on pull requests targeting main and pushes to main. Local verification in a clean clone passed all 15 automated tests and 10 evals.|
|3|Security Findings handled|Every Critical and High Finding is fixed or has a written, owned reason; remediation log is complete|Security remediation changes were merged through PRs #57, #58, and #59. Docker hardening and HTTP security header tests are included. Pending: verify and link docs/security/remediation-log.md, including documented ownership and disposition of all Critical and High findings.|
|4|No Secrets in the repo or images|Search the code and history for keys and tokens; confirm .env is ignored and .env.example has placeholders only|Verified that `.env` is excluded by `.gitignore` and `.dockerignore`. `git check-ignore .env` confirmed Git ignores it; `git ls-files .env` and `git log --all --oneline -- .env` returned no results. `.env.example` contains only PORT=8080 and NODE\_ENV=production. Docker image history showed only the intended application files being copied. Container inspection showed only expected environment variables, and `docker compose exec heart-rate-calculator` confirmed `.env` is absent from `/app`.<br />|
|5|Version Tagged|Annotated tag v1.0.0 on the release commit; v0.9.0 marks the pre-remediation state|v0.9.0 and v1.0.0 tags have been created|
|6|Release Notes Written|GitHub Release with what changed, known issues, and how to run it|Release Link|
|7|Health Check and Logs|/health (or equivalent) answers; startup and errors are visible in docker compose log|Passed. Record the healthy container, HTTP 200, and successful startup logs.
|8|Rollback Drill Performed|See below; you actually did it, and it worked|Notes in
docs/release/rollback-drill.md|
|9|Runbook exists|One page; see template below|docs/release/RUNBOOK.md|
|10|AI risk register exists|One page; see template below|docs/governance/risk-
register.md|
|11|README matches reality|A teammate follows only the README and succeeds|Passed. A teammate followed the README instructions to set up and run the application successfully el 12/4/26.|
|12|User-facing disclosure|The app tells users it is automated, may be wrong, and how to reach a human|Passed. The README includes a user-facing disclosure explaining that the application is automated, its results are estimates and may be inaccurate, and users can contact the project team for assistance.|



