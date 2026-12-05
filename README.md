# HCDD 412 – Team 1: Heart Rate Calculator

## Project Overview

Team 1's HCDD 412 project is a web-based Heart Rate Calculator. It lets users enter their age, and optionally a current heart rate, to see an estimated maximum heart rate, moderate and vigorous exercise zones, and a classification of the current reading.

Current release: **v1.0.0**. Pre-remediation baseline: **v0.9.0** (also tagged `week13-milestone`).

## Project Summary

The repository contains a Node.js heart rate calculator, a Dockerfile and Docker Compose file for running it locally, and an Azure Bicep template for its hosting environment. The template defines a Linux Azure App Service configured for Node.js 24 LTS with HTTPS-only access.

Supporting documentation is under `docs/`: architecture decision records (`docs/adr`), security remediation (`docs/security`), release and operations (`docs/release`), and AI risk governance (`docs/governance`).

## Run with Docker (recommended)

Requires Docker Desktop. From a fresh clone:

```powershell
Copy-Item .env.example .env        # macOS/Linux: cp .env.example .env
docker compose up --build -d
```

Then open <http://127.0.0.1:8080/>.

Check that it is healthy:

```powershell
docker compose ps                  # STATUS should read: Up (healthy)
Invoke-WebRequest http://127.0.0.1:8080/ -UseBasicParsing   # expect StatusCode 200
docker compose logs --tail 50      # expect: Heart Rate Calculator listening on port 8080
```

Stop it with `docker compose down`. The health check URL is `/`.

## Run without Docker

Requires Node.js (tested on Node.js 24).

```text
npm start
```

The application listens on port `8080` locally, or on the port supplied by Azure through the `PORT` environment variable. Open `/` to verify that the app is running.

## Run the tests

```text
npm ci
npm test
python evals/run_evals.py
```

The same checks run in GitHub Actions on every pull request to `main`.

## Azure deployment note

If an App Service was manually stopped, start it in Azure Portal before testing the deployment. A stopped App Service returns HTTP 403 even when the deployment package uploaded successfully.

## Human Oversight and Disclosure

The Heart Rate Calculator is an automated tool for estimating maximum heart rate and heart rate zones. Its results are estimates and may be wrong. If you need to reach a person with questions or concerns, or need help with the application, please contact our development team:

- **Eric** els5879@psu.edu
- **Erika** enl5197@psu.edu
- **Timothy** tzp5401@psu.edu
- **Giovanni** gbm5391@psu.edu

**Human Oversight Rule:** Automated calculations must not be used to make medical decisions, diagnose health conditions, or guide medical treatment. Contact a qualified professional if you need medical help.

The same notice appears in the footer of the web page.

## Release and operations documents

- Release checklist: `docs/release/checklist.md`
- Runbook: `docs/release/RUNBOOK.md`
- Rollback drill: `docs/release/rollback-drill.md`
- Security remediation log: `docs/security/remediation-log.md`
- AI risk register: `docs/governance/risk-register.md`