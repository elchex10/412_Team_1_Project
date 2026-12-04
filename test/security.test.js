
// HCDD 412 - Team 1
// Giovanni Matos - Week 14 Security Remediation
// Regression tests for security findings F-01 through F-06

// HCDD 412 - Team 1
// Timothy Phan - Week 14 Security Remediation
// Regression tests for security findings F-07 and F-08

// Import the Node.js modules needed for testing
const assert = require("node:assert/strict");
const { before, after, test } = require("node:test");
const { spawn } = require("node:child_process");
const path = require("node:path");
// File system access for tests
const fs = require("node:fs");

// Use a separate port so the tests do not interfere
// with our Docker application running on port 8080.
const PORT = 18081;
const BASE_URL = `http://127.0.0.1:${PORT}`;
// Read the Dockerfile for tests
const DOCKERFILE = fs.readFileSync(
  path.join(__dirname, "../Dockerfile"),
  "utf8"
);

let server;

// Start the actual application server before running the tests.
before(async () => {
  server = spawn(process.execPath, [
    path.join(__dirname, "../server.js")
  ], {
    env: { ...process.env, PORT: String(PORT) },
    stdio: ["ignore", "pipe", "pipe"]
  });

  // Wait until the server is running before sending requests.
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error("Server startup timed out"));
    }, 5000);

    server.stdout.on("data", (data) => {
      if (data.toString().includes("listening on port")) {
        clearTimeout(timer);
        resolve();
      }
    });

    // Handle any errors that occur when starting the server.
    server.once("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });

    server.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`Server exited with code ${code}`));
    });
  });
});

// Stop the test server once all tests are finished.
after(() => {
  if (server) server.kill();
});

// =================================================
// F-01 - Content Security Policy
// Severity: Medium
// =================================================

// Check that the application returns a CSP header.
// This helps restrict where scripts and other resources
// can be loaded from.
test("Content Security Policy is configured", async () => {
  const response = await fetch(BASE_URL);
  const csp = response.headers.get("content-security-policy");

  assert.equal(response.status, 200);
  assert.ok(csp);

  // Make sure the main security directives are included.
  assert.match(csp, /default-src 'self'/);
  assert.match(csp, /script-src 'self'/);
  assert.match(csp, /object-src 'none'/);
  assert.match(csp, /frame-ancestors 'none'/);
});

// =================================================
// F-02 - Anti-clickjacking Protection
// Severity: Medium
// =================================================

// Verify that other websites are not permitted
// to display our application inside a frame.
test("Anti-clickjacking protection is configured", async () => {
  const response = await fetch(BASE_URL);

  assert.equal(
    response.headers.get("x-frame-options"),
    "DENY"
  );
});

// =================================================
// F-03 - Cross-Origin Embedder Policy
// Severity: Low
// =================================================

// Check that the application requires permission
// before loading resources from another origin.
test("Cross-Origin Embedder Policy is configured", async () => {
  const response = await fetch(BASE_URL);

  assert.equal(
    response.headers.get("cross-origin-embedder-policy"),
    "require-corp"
  );
});

// =================================================
// F-04 - Cross-Origin Opener Policy
// Severity: Low
// =================================================

// Verify that the application uses a same-origin
// policy to isolate its browsing context.
test("Cross-Origin Opener Policy is configured", async () => {
  const response = await fetch(BASE_URL);

  assert.equal(
    response.headers.get("cross-origin-opener-policy"),
    "same-origin"
  );
});

// =================================================
// F-05 - Cross-Origin Resource Policy
// Severity: Low
// =================================================

// Check the main page, JavaScript, and CSS files.
// Team 2 identified this missing header on multiple
// resources, so we need to test each affected resource.
test("Cross-Origin Resource Policy protects static files", async () => {
  for (const route of ["/", "/client.js", "/style.css"]) {
    const response = await fetch(BASE_URL + route);

    // Make sure the resource still loads successfully.
    assert.equal(response.status, 200);

    // Verify that the security header is present.
    assert.equal(
      response.headers.get("cross-origin-resource-policy"),
      "same-origin"
    );
  }
});

// =================================================
// F-06 - Permissions Policy
// Severity: Low
// =================================================

// Our calculator does not require access to the user's
// camera, microphone, or location. This test checks
// that these unnecessary browser permissions are disabled.
test("Unnecessary browser permissions are disabled", async () => {
  const response = await fetch(BASE_URL);
  const policy = response.headers.get("permissions-policy");

  assert.ok(policy);
  assert.match(policy, /camera=\(\)/);
  assert.match(policy, /microphone=\(\)/);
  assert.match(policy, /geolocation=\(\)/);
});

// =================================================
// F-07 - Container Non-Root User
// =================================================

// Verify that the Dockerfile uses the non-root node user.
test("Container runs as a non-root node user", () => {
  assert.match(DOCKERFILE, /^USER\s+node\s*$/m);
});

// =================================================
// F-08 - Docker Health Check
// =================================================

// Verify that Docker has a health check configured
// and that the application responds successfully.
test("Docker health check is configured", async () => {
  assert.match(DOCKERFILE, /^HEALTHCHECK\b/m);

  assert.ok(
    DOCKERFILE.includes("http://127.0.0.1:8080/")
  );

  const response = await fetch(BASE_URL);

  assert.equal(response.status, 200);
});
