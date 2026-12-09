# PMS ticket testing

Add each Superworks PMS ticket when it comes in for testing. Use the PMS ticket number in file names and link the test report from the list below.

- UI testing goes in [`UI/`](UI/). Put test plans in `UI/specs/`, automated tests in `UI/tests/`, and reports and screenshots in `UI/reports/` and `UI/reports/evidence/`.
- API testing goes in [`API/`](API/). Put Postman collections in `API/postman/collections/` and reports in `API/reports/`.
- For tickets that need both kinds of testing, use one list entry and link both reports.

For each report, record the steps run, expected result, actual result, status, and evidence. Mark unrun checks and blockers explicitly.

## Ticket list

| PMS ticket | Title | Testing type | Status | Reports |
| --- | --- | --- | --- | --- |
| #1417 | Google Business: edit profile info from RecurPost (hours, holiday hours, description, phone, website) | UI + API | Testing | [UI report](UI/1417/test-report.md) (in progress) |