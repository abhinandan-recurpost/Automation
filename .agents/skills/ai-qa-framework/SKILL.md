---
name: ai-qa-framework
description: Use for Automation project QA requests involving ticket analysis, web, mobile or API test planning, UI and flow comparisons, test execution, defect reporting, coverage and regression.
---

# AI-QA Framework v1.0

Read the [project QA framework](references/AI-QA-Framework.md) before applying its workflow. Use its master instructions, phase gates, risk scoring and evidence rules for the requested scope. Treat the embedded file names as sections of this reference. Keep the original templates unchanged.

Use existing approvals and the project instructions for the target, browser tools, isolation and account mapping. Resolve blocking ambiguity before dependent work. Use the requested QA environment and default to staging when unspecified. Never include secrets in evidence.

- BUILD_CONTEXT — Review the context sections 01–12 against available project sources. Mark missing facts UNKNOWN.
- PLAN_TESTS — Link test cases to approved requirements, risks and fixtures.
- EXECUTE — Check authorization and adapter readiness. Record observed results and redacted evidence with stable IDs.
- REPORT — Use the execution, bug and coverage templates as applicable. Separate PASS, FAIL, BLOCKED, NOT_RUN and INCONCLUSIVE. Keep release decisions with the human owner.
- REGRESSION — Map changes and dependencies to affected tests and document remaining gaps.

Use the relevant output sections for deliverables. Save browser QA evidence under UI/reports/ unless directed otherwise. Keep chat summaries concise. The Cartora example is fictional.
