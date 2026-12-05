# HCDD 412 – Team 1: Heart Rate Calculator



## Project Overview

Team 1's HCDD 412 project is a web-based medical Heart Rate Calculator. The goal is to develop a simple web application that allows users to calculate their heart rate using relevant input.



## Project Summary

The repository contains a Node.js heart rate calculator and an Azure Bicep template for its hosting environment. The template defines a Linux Azure App Service configured for Node.js 24 LTS with HTTPS-only access.

## Run locally

```text
npm start
```

The application listens on port `8080` locally, or on the port supplied by Azure through the `PORT` environment variable. Use `/health` to verify that the app is running.

If an App Service was manually stopped, start it in Azure Portal before testing the deployment. A stopped App Service returns HTTP 403 even when the deployment package uploaded successfully.

## Human Oversight and Disclosure

The Heart Rate Calculator assistant is automated tool used for estimating maximum heart rate and heart rate zones. It may be wrong. If you need to reach a person for any questions, concerns, or if you need any assistance with the application please contact are development team: 

- **Eric**  els5879@psu.edu
- **Erika** enl5197@psu.edu
- **Timothy** tzp5401@psu.edu
- **Giovanni** gbm5391@psu.edu

**Human Oversight Rule:** Automated calculations should not be used to make medical descisions, diagnose health conditions, or be used for medical treatment. Contact a professional if you need to seek help.
