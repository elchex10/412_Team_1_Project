# Remediation log

| Finding | Severity | Decision | Fix (PR link) | Evidence it is fixed | Regression check | Residual risk |
|---|---|---|---|---|---|---|
| F-01: Missing Content Security Policy | Medium | Fixed | [#57](https://github.com/elchex10/412_Team_1_Project/pull/57) | CSP header verified through HTTP response and ZAP rescan | `test/security.test.js` - Content Security Policy | Low |
| F-02: Missing anti-clickjacking protection | Medium | Fixed | [#57](https://github.com/elchex10/412_Team_1_Project/pull/57) | X-Frame-Options: DENY verified through HTTP response and ZAP rescan | `test/security.test.js` - Anti-clickjacking protection | Low |
| F-03: Missing COEP header | Low | Fixed | [#57](https://github.com/elchex10/412_Team_1_Project/pull/57) | Cross-Origin-Embedder-Policy: require-corp verified | `test/security.test.js` - Cross-Origin Embedder Policy | Low |
| F-04: Missing COOP header | Low | Fixed | [#57](https://github.com/elchex10/412_Team_1_Project/pull/57) | Cross-Origin-Opener-Policy: same-origin verified | `test/security.test.js` - Cross-Origin Opener Policy | Low |
| F-05: Missing CORP header | Low | Fixed | [#57](https://github.com/elchex10/412_Team_1_Project/pull/57) | Cross-Origin-Resource-Policy: same-origin verified across HTML, JavaScript, and CSS | `test/security.test.js` - Cross-Origin Resource Policy | Low |
| F-06: Missing Permissions Policy | Low | Fixed | [#57](https://github.com/elchex10/412_Team_1_Project/pull/57) | Camera, microphone, and geolocation permissions disabled and verified | `test/security.test.js` - Browser permissions | Low |
| F-07: Container running as root | High | Fixed | [#59](https://github.com/elchex10/412_Team_1_Project/pull/59) | `f07-user-before.txt` recorded `root`; `f07-user-after.txt` recorded `node`; `id` confirmed a non-zero UID | `test/security.test.js` - Container runs as a non-root node user; `regression-tests-f07-after.txt` | Low |
| F-08: Missing Docker health check | Low | Fixed | [#59](https://github.com/elchex10/412_Team_1_Project/pull/59) | `f08-health-before.txt` recorded no health check; `f08-health-after.txt` recorded `healthy`; `docker-healthcheck-config.txt` records the configured health check | `test/security.test.js` - Docker health check is configured; `regression-tests-f07-after.txt` | Low |

## Additional Container Vulnerability Remediation

During remediation, an additional Trivy image scan identified 73 vulnerability findings that were not included in the original peer assessment.

To resolve these findings, I updated the Alpine operating system packages, removed unnecessary npm and Corepack tooling, restricted the files copied into the production image, and configured the application to run directly through Node.js.

| Severity | Before | After |
|---|---:|---:|
| Critical | 1 | 0 |
| High | 36 | 0 |
| Medium | 25 | 0 |
| Low | 11 | 0 |
| **Total** | **73** | **0** |

- Owner: Giovanni Matos
- Decision: Fixed and verified locally
- Fix: [PR #58](https://github.com/elchex10/412_Team_1_Project/pull/58)
- Commit: `42d8b5f`
- Evidence: `trivy-image.json` and `trivy-image-after.json`
- Regression check: Rebuilt the Docker image, repeated the Trivy scan, verified HTTP 200 OK, confirmed npm removal, and reran the automated tests (13 at the time of this PR).
- Residual risk: Low. Future vulnerabilities may be discovered in the base image or runtime packages.

## Verification Summary

- All eight assigned peer security findings (`F-01` through `F-08`) were resolved.
- OWASP ZAP reported 65 passing rules, zero failures, and three remaining accepted warnings.
- Container vulnerability findings were reduced from 73 to zero.
- All 13 automated tests passed after PR #57 and PR #58, and all 15 automated tests passed after PR #59.
- The application remained operational after remediation.
- PR #57 (`ee5538a`), PR #58 (`8bfd093`), and PR #59 (`000c77f`) have been reviewed and merged into `main`.

## Supporting Evidence

All supporting evidence has been saved in the security-evidence folder.

- `security-before.txt`
- `security-after.txt`
- `regression-tests.txt`
- `regression-tests-after.txt`
- `zap-after.html`
- `zap-after.json`
- `zap.yaml`
- `trivy-image.txt`
- `trivy-image.json`
- `trivy-image-after.txt`
- `trivy-image-after.json`

### Additional F-07 and F-08 evidence

- `f07-user-before.txt`
- `f07-user-after.txt`
- `f08-health-before.txt`
- `f08-health-after.txt`
- `docker-healthcheck-config.txt`
- `regression-tests-f07-after.txt`
- `trivy-config-f07-after.txt`
- `trivy-image-f07-after.txt`
- `trivy-image-f07-after.json`
- `zap-f07-after.html`
- `zap-f07-after.json`

## Risks we accepted on purpose

- **Suspicious Comments (ZAP 10027):** The flagged comments describe normal application functionality and do not disclose sensitive information. Owner: Giovanni Matos.
- **Non-Storable Content (ZAP 10049):** The no-store cache policy is intentional to protect potentially sensitive user information. Owner: Giovanni Matos.
- **Modern Web Application (ZAP 10109):** Informational alert identifying client-side JavaScript functionality rather than a confirmed vulnerability. Owner: Giovanni Matos.

## F-07 and F-08 remediation update

- Owner: Timothy Phan (`tzp5401`)
- Fix: [PR #59](https://github.com/elchex10/412_Team_1_Project/pull/59)
- Merge commit: `000c77f` (merged into `main` on December 4, 2026)
- F-07 change: Added `USER node` to the Dockerfile so the application runs as the non-root Node user rather than root.
- F-08 change: Added a Docker `HEALTHCHECK` that uses Node's built-in HTTP module to request `http://127.0.0.1:8080/` and returns success only when the response status is HTTP 200.
- Regression checks: Added the F-07 test, `Container runs as a non-root node user`, and the F-08 test, `Docker health check is configured`, to `test/security.test.js`.
- Test result: The updated regression run reported 15 tests passed and zero failures (13 existing tests plus two F-07/F-08 tests).
- Runtime verification: The container user was checked with `docker compose exec heart-rate-calculator whoami` and `id`; the health state and configuration were checked with `docker inspect`.
- Functional impact: The existing heart-rate calculations, current heart-rate classification, and feedback functionality were not changed.
- Residual risk: Low. The non-root account reduces privileges but does not eliminate application or container vulnerabilities. The health check reports whether the configured endpoint responds successfully; it does not repair an unhealthy application.

## Related Decision Record

[ADR-0009](../adr/ADR-0009.md) records the most significant security decision: running the application as a non-root container with a Docker health check.