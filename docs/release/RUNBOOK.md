Heart Rate Calculator: Operations Runbook

# Heart Rate Calculator: Operations Runbook

**Application:** Heart Rate Calculator | **Version:** v1.0.0
**Repository:** `elchex10/412_Team_1_Project` | **Default port:** 8080 | **Deployment:** Docker Compose

| | |
|---|---|
| **What is it?** | The Heart Rate Calculator calculates a user's estimated maximum heart rate and heart rate zones from their age and, optionally, a current heart rate. It is an automated estimator, not a medical device. |
| **Start / Stop** | Start: `Copy-Item .env.example .env` then `docker compose up --build -d`. Stop: `docker compose down`. |
| **Is it healthy?** | Health check URL: `http://127.0.0.1:8080/`. Run `Invoke-WebRequest http://127.0.0.1:8080/ -UseBasicParsing`; a good answer contains `StatusCode : 200` and `StatusDescription : OK`. Run `docker compose ps`; a healthy container shows `Up (healthy)`. |
| **Where are the logs?** | Last 50 lines: `docker compose logs --tail 50`. Follow live: `docker compose logs -f` (Ctrl+C to stop). All logs: `docker compose logs`. Normal output includes `Heart Rate Calculator listening on port 8080`. Investigate any error, or if the app fails to start or respond. The server does not log user inputs. |
| **Common failures** | See below. |
| **How to roll back** | See below. The full drill record is in `docs/release/rollback-drill.md`. |
| **Who to contact** | Erika, Developer. Eric, Release Lead. Timothy, Tester. Giovanni, Product Manager. Emails are in the README. |

## Common failures

**Problem 1: Application does not start.**
Possible cause: Docker Desktop is not running or the container failed to build.
Fix: open Docker Desktop, run `docker compose ps` and `docker compose logs`, then `docker compose up --build -d`.

**Problem 2: Port 8080 is already in use.**
Possible cause: another application, or an older container, is using port 8080.
Fix: identify and stop it (for example `docker compose down` in the other clone), then `docker compose up --build -d`.

**Problem 3: Previous release does not report a healthy status after rollback.**
During the rollback drill, the earlier version (`v0.9.0`) started and returned HTTP 200, but Docker did not report a health status because that version's Dockerfile has no `HEALTHCHECK`.
Fix: run `docker compose ps` and `docker compose logs`, then test directly with `Invoke-WebRequest http://127.0.0.1:8080/ -UseBasicParsing`. An HTTP 200 response confirms the application responds.

## How to roll back

1. `docker compose down`
2. `git checkout v0.9.0` (the pre-remediation baseline, also tagged `week13-milestone`; it has no health check, non-root user or security headers, so use it only if v1.0.0 is unusable)
3. `docker compose up --build -d`
4. Check `Invoke-WebRequest http://127.0.0.1:8080/ -UseBasicParsing` returns 200, and `docker compose logs --tail 50`.
5. To return to the current version: `docker compose down`, `git checkout main`, `docker compose up --build -d`.

For the Azure deployment, revert the bad commit through a pull request into `main`; the deployment workflow redeploys automatically.

Application: Heart Rate Calculator

Repository: elchex10/412\_Team\_1\_Project

Default port: 8080

Deployment: Docker Compose



|What is it?|The Heart Rate Calculator calculates a user's estimated maximum heart rate and heart rate zones based on the user's age and current heart rate|
|-|-|
|Start/Stop|To start the application enter this in the terminal: <br />Copy-Item .env.example .env<br />docker compose up --build -d<br />To stop the application enter this in the terminal: <br />docker compose down<br />|
|Is it healthy?|Health check URL: http://localhost:8080/<br /><br />Run this command in PowerShell:<br /><br />Invoke-WebRequest http://localhost:8080/ -UseBasicParsing<br /><br />A good answer should contain:<br /><br />StatusCode : 200<br />StatusDescription : OK<br /><br />Can also check container health status using this command:<br /><br />docker compose ps<br /><br />A healthy container should show:<br /><br />STATUS<br />Up (healthy)<br /><br />The application should be accessible through 127.0.0.1:8080.     |
|Where are the logs?|To see most recent 50 log lines enter this: <br />docker compose logs --tail 50<br />To continuously monitor application logs enter this: <br />docker compose logs -f<br />To look at application logs: <br />docker compose logs <br /><br />Normal output includes:<br /><br />Heart Rate Calculator listening on port 8080<br /><br />The deployment startup message may also appear:<br /><br />Deployment succeeded to production<br /><br />Errors should be investigated if the application fails to start or respond.<br /><br />Press Ctrl+C to stop following the logs.|
|Common Failures|Problem 1: Application does not start<br /><br />Possible cause: Docker Desktop is not running or the container failed to build.<br /><br />Fix:<br /><br />  1. Open Docker Desktop.<br /><br />  2. Check the container status:<br /><br />       docker compose ps<br /><br />  3. Review the logs:<br /><br />       docker compose logs<br /><br />  4. Rebuild and restart:<br /><br />       docker compose up --build -d<br /><br />Problem 2: Port 8080 is already in use<br /><br />Possible cause: Another application is using port 8080.<br /><br />Fix:<br /><br />  1. Identify the application using port 8080.<br /><br />  2. Stop the application.<br /><br />  3. Restart the Heart Rate Calculator:<br /><br />       docker compose up --build -d<br /><br />Problem 3: Previous release does not report a healthy status after rollback<br /><br />During the rollback rehearsal, the earlier application version started and returned HTTP 200, but Docker did not report a health status because that version did not have a configured Docker HEALTHCHECK.<br /><br />Fix:<br /><br />  1. Check whether the application is running:<br /><br />       docker compose ps<br /><br />  2. Review its logs:<br /><br />       docker compose logs<br /><br />  3. Test the application directly:<br /><br />     Invoke-WebRequest http://localhost:8080/ -UseBasicParsing<br /><br />A HTTP 200 response confirms that the application responds|
|How to roll back|Follow the documented procedure in docs/release/rollback-drill.md|
|Who to contact|Erika- Developer<br />Eric- Release Lead<br />Timothy- Tester<br />Giovanni- Product Manager|



