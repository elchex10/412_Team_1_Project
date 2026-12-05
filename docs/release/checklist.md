Production Release Checklist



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



