# PMS ticket testing

Add each Superworks PMS ticket when it comes in for testing. Use the PMS ticket number in file names and link the test report from the list below.

- UI testing goes in [`UI/`](UI/). Put test plans in `UI/specs/`, automated tests in `UI/tests/`, and reports and screenshots in `UI/reports/` and `UI/reports/evidence/`.
- API testing goes in [`API/`](API/). Put Postman collections in `API/postman/collections/` and reports in `API/reports/`.
- For tickets that need both kinds of testing, use one list entry and link both reports.

For each report, record the steps run, expected result, actual result, status, and evidence. Mark unrun checks and blockers explicitly.

## Ticket list

| PMS ticket | Title | Testing type | Status | Reports |
| --- | --- | --- | --- | --- |
| #104 | Pause and reconnect scheduling | UI | Apptest failed for paused Queue and paused profile | [Apptest run](UI/104/test-report-apptest.md) · [Scheduling cases](UI/104/test-cases.md) · [Dispatch cases](UI/104/dispatch-test-plan.md) |
| #1421 | Schedule dashboard redesign | UI | Status and profile filter persistence failures | [New dashboard QA](UI/1421/test-report-new-dashboard.md) |
| #1426 | Instagram: turn off comments | UI | Apptest composer and draft passed; live verification pending | [Apptest test report](UI/1426/test-report-apptest.md) |
| #1393 | X Retweet and Un-Retweet | UI | Apptest core flow passed; cross-workspace state failed | [Test report and evidence](UI/1393/test-report-apptest.md) |
| #1414 | Bluesky galleries and ten-minute videos | UI + API | Appdev1 partial run | [Review and test cases](UI/1414/test-cases.md), [Appdev1 results](UI/1414/test-report-appdev1.md) |
| #1417 | Google Business: edit profile info from RecurPost (hours, holiday hours, description, phone, website) | UI + API | Testing | [UI report](UI/1417/test-report.md) (in progress), [10 December UI regression](UI/1417/regression-report-2026-12-10.md), [live UI regression](UI/1417/live-regression-report-2026-12-10.md) (partial; phone restore blocked) |
| #1419 | Facebook Page: edit profile from RecurPost | UI | 11 passed, 1 blocked, 1 partial | [UI test plan](UI/1419/test-plan.md), [UI test report](UI/1419/test-report.md) |
| #1420 | Bluesky: edit profile from RecurPost | UI | 15 passed, 2 failed, 4 blocked, 1 partial | [Test plan](UI/1420/test-plan.md), [Test cases](UI/1420/test-cases.md), [Dev3 report](UI/1420/test-report.md) |
| #1431 | Facebook Inbox: hide and unhide comments | UI | Staging blocked, Appdev1 core flow passed | [Playwright report](UI/1431/test-report.md) |
