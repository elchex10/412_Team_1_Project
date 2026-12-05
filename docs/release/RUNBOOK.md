Heart Rate Calculator: Operations Runbook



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



