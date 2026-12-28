# RecurPost #1433 | Pinterest and YouTube composer defaults

**Dev5 desktop QA · 28 December 2026 · 5 of 5 scenarios passed**

The composer showed the saved destination for a single Pinterest board and the saved category for a single YouTube channel. When profiles had different defaults, the composer displayed them separately. No confirmed Dev5 defect was found. The evidence covers the composer before submission. It does not establish what the platforms receive.

**Decision requested** Confirm whether Social Profiles should distinguish an unset YouTube category from an explicit Entertainment selection. See OBS-01 in section 15.

## Quick start

For a retest, confirm the workspace and fixtures in sections 7 and 11, then run the cases in section 13. For the results, read sections 14–17. This document consolidates existing evidence from the [Dev5 run](events.log) and [earlier comparison](../README.md). The linked screenshots are relative to this file.

## QA workflow and gates

| Phase | Work and evidence | Gate |
|---|---|---|
| 1. Build context | Sections 1–11 map ticket requirements to the owner journey. | Unknowns are listed in section 2. |
| 2. Plan tests | Sections 12–13 prioritize the risk of copying one profile’s defaults to another. | Use the ticket and developer clarification for expected behavior. |
| 3. Prepare | Section 11 records the QA target and allowed actions. | Confirm the fixture state before repeating. |
| 4. Execute | Section 14 records isolated runs and one retry. | Stop before saving or publishing. |
| 5. Validate | Section 15 separates a UX question from a defect. | Review the settings discrepancy with the product owner. |
| 6. Report | Section 16 gives counts and limits. | Release decision stays with the release owner. |
| 7. Regress | Section 17 maps changes to tests. | Recheck scope before any additional writes. |

**Operating rules and roles** The QA analyst records sources, designs cases and compares observations with expected outcomes. The executor records redacted evidence. Product resolves ambiguity and the release owner decides whether to ship. One tester can perform all QA roles. Use UNKNOWN for missing facts and INCONCLUSIVE when no expected behavior is established.

**Framework commands** BUILD_CONTEXT uses sections 1–11, PLAN_TESTS uses 12–13, EXECUTE uses 14 and 18, REPORT uses 15–16, and REGRESSION uses 17. These are workflow labels.

## 01 · Product overview

RecurPost web lets a workspace owner prepare a one-off post for several social profiles. This change concerns Social Profiles settings, the profile picker and the Pinterest and YouTube tabs under Customize. The application build identifier is UNKNOWN. Mobile, APIs, bulk posts and actual delivery were outside this run.

| Source | Location and version | Use |
|---|---|---|
| S1 | Superworks PMS, RecurPost Tech #1433, Expected Behaviour, reviewed 28 Dec 2026 | Visibility of saved defaults |
| S2 | Developer comment on #1433, 14 Dec 2026 | Risk of applying one profile’s value to all, plus YouTube fallback |
| S3 | [Appdev1 and Dev5 comparison](../README.md), 28 Dec 2026 | Prior behavior and fixture setup |
| S4 | [Execution log](events.log), RUN-1433-20261228 | Actual values, timestamps and selections |
| S5 | [AI-QA Framework v1.0](../../../../.agents/skills/ai-qa-framework/references/AI-QA-Framework.md) | Test design and reporting conventions |

## 02 · Business requirements

| ID | Acceptance criterion | Source and status | Risk |
|---|---|---|---|
| REQ-1 | Show the selected board’s saved destination in the Pinterest tab before publishing. | S1, ticket requirement | High |
| REQ-2 | Show the selected channel’s saved category in the YouTube tab before publishing. | S1, ticket requirement | High |
| REG-1 | Preserve per-profile defaults when selections differ. A manual override applies to the current post. Reset restores the applicable defaults. | S2 and S3, regression checks | High |

### Open questions

| ID | Question | Impact and owner | Resolution |
|---|---|---|---|
| GAP-01 | Should settings distinguish fallback Entertainment from an explicitly saved category? | Users may misread the saved state. Product owner | Open, OBS-01 |
| GAP-02 | Which exact builds were deployed? | Reproducing a specific revision. Release owner | UNKNOWN |
| GAP-03 | How should two explicitly saved, different YouTube categories appear together? | Distinct saved values need a second configured fixture. QA and product | Not covered by the four-channel sample |

## 03 · Roles and permissions

| Role | Resource and scope | Action | Run coverage |
|---|---|---|---|
| QA account owner | Assigned QA workspace | Read settings and edit an unsaved composer | Exercised for REQ-1, REQ-2 and REG-1 |
| Member or restricted role | Same workspace | Read or change defaults | Permission rules UNKNOWN, not tested |
| Other tenant | External workspace | Access profiles | Outside authorized scope, no access attempted |

## 04 · User journeys

**J1 · Inspect defaults.** The owner signs in, selects the QA workspace, opens Share a post → Create a post manually, chooses a profile and opens Customize. The relevant network tab shows the saved value. REQ-1 and REQ-2.

**J2 · Change the selection.** Add profiles with different or missing defaults. Expand the list, compare values, then remove all but one. The remaining profile determines the displayed default. REG-1.

**J3 · Override and recover.** Enter a temporary URL or category, switch tabs, return and reset. Check the original value or mixed state. End the isolated browser session without saving. REG-1. Browser back, refresh and recovery after interruption were not tested.

## 05 · State transitions

| Entity and initial state | Event and guard | Expected state | Side effect or invalid response | ID |
|---|---|---|---|---|
| Board, unselected | Choose one configured board | Saved link visible | Composer only | REQ-1 |
| Channel, unselected | Choose configured channel | Saved category visible | Composer only | REQ-2 |
| Single default | Add a profile with another value or none | Mixed defaults, no automatic common override | No cross-profile copy in the UI | REG-1 |
| Mixed selection | Keep one profile | Its value or blank if unset | Composer only | REG-1 |
| Default or mixed | Manual edit, then reset | Restore applicable state | Invalid input response UNKNOWN | REG-1 |

## 06 · Field validations

| Field | Type and default | Checks performed | Unverified constraints |
|---|---|---|---|
| Pinterest destination | URL, saved value or blank | Prefill, blank, mixed selection, manual replacement and reset | Length, malformed URLs, Unicode and submit-time validation |
| YouTube content category | Single selection, saved value or placeholder | Education, manual Music, reset, mixed and unset | Invalid category IDs, required status and server handling |
| Profile picker | Multi-select | 1, 2 and 13 boards, 1, 3 and 4 channels | Maximum selection and concurrent changes |

## 07 · Test data

| Fixture | Setup and expected data | Reset or limitation |
|---|---|---|
| F1 | QA workspace qa-1433-Composer-Defaults, owner login from the local QA mapping | Fresh context per case. No credentials in this file. |
| F2 | Food Ideas 1433, Travel Ideas 1433 and yapper use https://example.com/?board=food, https://example.com/?board=travel and https://example.com/?board=yapper respectively | Existing shared settings retained |
| F3 | Art, Books, Design, Fashion, Fitness, Garden, Home, Music, Nature and Sports Ideas 1433 each showed no saved link | Garden checked independently in settings |
| F4 | Four channels. One showed Education and three appeared unset in the composer. | Settings displayed Entertainment for those three. See OBS-01. |
| F5 | Temporary override values were https://example.com/?post=manual and Music | Reset in composer and close context |

## 08 · API contracts

| Interface | Auth and schema | Response, side effects and idempotency | Source |
|---|---|---|---|
| Profile default retrieval | Owner UI session. Endpoint, method and schema UNKNOWN. | No API assertions or response capture | UI evidence only |
| Post submission | Contract UNKNOWN | Not called. Retry behavior UNKNOWN. | Outside scope |

No API contract was provided. Browser behavior cannot establish API or database correctness.

## 09 · Dependencies and data model

| Component | Dependency and invariant | Failure risk | ID |
|---|---|---|---|
| Profile picker | Workspace membership determines selectable profiles. | Wrong profile set | REQ-1, REQ-2 |
| Composer network tabs | Many profiles share one editable field per network. | One profile’s value overwrites others | REG-1 |
| Reset control | Current selection and saved profile data | Stale values after selection changes | REG-1 |
| Environment | Appdev1 and Dev5 share the QA database per user. | Setup changes can affect both environments. | All |

## 10 · UI/UX baseline

The prior Appdev1 run showed a [blank destination](../appdev1-pin-single.png) and [unselected category](../appdev1-yt-single.png). Dev5 showed the saved URL and Education with a default indicator. Mixed selections exposed a per-profile list. The 13-board list required scrolling. Desktop was checked at 1440 × 950. No approved design file, keyboard, screen-reader, contrast or mobile audit was available.

## 11 · Scope and environment

| Item | Value |
|---|---|
| Target | https://dev5.recurpost.com · prior baseline https://appdev1.recurpost.com |
| Browser | Chromium 159.0.8154.6 through Playwright, isolated contexts |
| Run | RUN-1433-20261228 · 05:44:52–05:49:53 UTC on 28 Dec 2026 |
| Account and data | F1–F5. UI language English. Browser time zone UNKNOWN. |
| Allowed | Read QA settings, select profiles, edit unsaved fields, reset, capture evidence |
| Excluded | Production, profile changes during this run, drafts, scheduling, publishing and external messages |
| Stop conditions | Wrong workspace, unexpected access, real-world side effect or uncertain submission |
| Evidence | Local screenshots and UTC log. Review visible profile details before external sharing. Retention period UNKNOWN. |

## 12 · Testing strategy

Score equals impact multiplied by likelihood, each rated 1–5. Scores 15–25 are high, 6–14 medium and 1–5 low. The main risk is a shared field silently applying one account’s default to all selected accounts. Tests combine configured and unset values, single and multiple selections, tab changes and reset. The UI exit criterion is that both saved fields display correctly and no tested selection silently copies another profile’s value. Actual delivery requires separate authorization and evidence.

## 13 · Test cases

Use F1 and J1 for every case. End each case by closing the isolated context without saving.

| Case | Requirement and risk | Fixture and technique | Steps | Expected result |
|---|---|---|---|---|
| TC01 | REQ-1, REQ-2, REG-1 · 4×5 | F2, F4, F5 · functional | Select Food and the Education channel. Edit both fields, switch tabs, reset each. | Saved values appear, edits survive tab switches and reset restores each value. |
| TC02 | REG-1 · 5×4 | F2, F3 · selection changes | Select all 13 boards, expand and scroll the list, keep only Travel. | Three URLs and ten unset entries. Travel URL returns. |
| TC03 | REG-1 · 4×4 | F2, F3 · empty value | Check Garden settings, select Garden, add Food, remove Food. | Garden stays blank. Mixed mode avoids a common link. |
| TC04 | REG-1 · 5×4 | F4, F5 · mixed categories | Select four channels. Inspect list, choose Music, reset and keep the Education channel. | Per-channel mode returns after reset. The last channel shows Education. |
| TC05 | REG-1 · 3×4 | F4 · fallback | Select one unset channel, then all three unset channels. | No explicit category is inferred. Fallback behavior is explained. |

## 14 · Execution results

All times below are UTC on 28 Dec 2026. Evidence IDs link to the local artifacts. The [event log](events.log) contains the full timestamp sequence.

| Case and attempt | Time | Actual result | Status | Evidence | Finding |
|---|---|---|---|---|---|
| TC01 #1 | 05:45:36 | Food and Education appeared. Both overrides reset. | PASS | [E01](TC01-food.png) · [E02](TC01-category.png) · [E03](TC01-pin-reset.png) · [E04](TC01-yt-reset.png) | None |
| TC02 #1 | 05:46:39 | All 13 entries matched the fixture mapping. Travel returned after deselection. | PASS | [E05](TC02-thirteen.png) · [E06](TC02-details.png) · [E07](TC02-travel.png) | None |
| TC03 #1 | 05:46:39 start | Selector targeted the background card and timed out. The QA check could not finish. | BLOCKED | [E08](events.log) | Automation selector |
| TC03 #2 | 05:48:54 | Composer-scoped selector worked. Garden remained blank before and after Food. | PASS | [E09](TC03-garden-settings.png) · [E10](TC03-blank-food.png) · [E11](TC03-back-blank.png) | Resolved |
| TC04 #1 | 05:48:16 | Four channels showed three unset and one Education. Reset restored separate defaults. | PASS | [E12](TC04-expanded.png) · [E13](TC04-reset.png) · [E14](TC04-single.png) | OBS-01 |
| TC05 #1 | 05:49:53 | One and three unset channels showed the placeholder and Entertainment fallback explanation. | PASS | [E15](TC05-unset-single.png) · [E16](TC05-unset-three.png) | OBS-01 |

## 15 · Bug reports

**Confirmed Dev5 defects: 0.** The first TC03 attempt was an automation issue. The corrected selector completed the scenario.

### OBS-01 · YouTube settings and composer describe an unset category differently

- **Traceability** REG-1, TC04 and TC05, RUN-1433-20261228, Dev5 build UNKNOWN.
- **Precondition** Use one of the three channels shown as unset in the composer.
- **Reproduce** Open its Social Profiles settings, note the category, close settings and select the same channel in Customize → YouTube.
- **Expected** The developer comment identifies Entertainment as the fallback. The required settings label for an unset category is unspecified.
- **Observed** [Settings](TC04-settings-0.png) showed Entertainment. [Composer](TC05-unset-single.png) showed Select Content Category and explained the fallback.
- **Frequency** Three of four channels showed this distinction in the sample. No independent database check was performed.
- **Disposition** INCONCLUSIVE as a defect. Potential confusion only. Severity and priority unassigned pending product clarification. No defect filed.

## 16 · Coverage and release report

| Requirement | Risk | Cases | Result | Open confirmed defects | Gap |
|---|---|---|---|---|---|
| REQ-1 | High | TC01, TC02, TC03 | PASS | 0 | Actual pin delivery |
| REQ-2 | High | TC01, TC04, TC05 | PASS | 0 | Two distinct explicitly saved categories |
| REG-1 | High | TC01–TC05 | PASS | 0 | Platform-side fallback and overrides |

- Ticket requirement design coverage was 2/2. REG-1 is an additional regression objective.
- Execution completion was 5/5. Pass rate was 5/5 on the latest valid attempt per case. There were six attempts, including one recovered automation block.
- Final case counts were 5 PASS, 0 FAIL, 0 BLOCKED, 0 NOT_RUN and 0 INCONCLUSIVE. OBS-01 is a separate question.

**Recommendation · CONDITIONAL GO for the tested desktop UI.** Confirm the intended settings label and assess the remaining multi-channel risk before broader sign-off. No production release decision was made.

## 17 · Regression plan

| Change | Component and dependency | Requirement | Cases and rationale | Result |
|---|---|---|---|---|
| CH-01 | Profile defaults → network tabs | REQ-1, REQ-2 | TC01 verifies the reported defect | PASS |
| CH-02 | Selection → mixed values and reset | REG-1 | TC02–TC04 cover accidental propagation | PASS |
| CH-03 | Missing category → fallback message | REG-1 | TC05 distinguishes fallback from saved values | PASS |
| NEXT-01 | Two explicitly saved YouTube categories | REQ-2, REG-1 | Repeat TC04 with two different saved categories and verify both names. | NOT_RUN, additional fixture required |
| NEXT-02 | Composer → platform delivery | REQ-1, REQ-2 | Verify actual per-profile output only in a separately authorized publication test. | NOT_RUN, outside this UI run |

## 18 · Execution adapter contract

Use Playwright with a fresh context for each case. Confirm the QA origin and workspace before interacting. Locate profiles inside the active composer to avoid matching cards behind it. Observe visible labels, input values and selected options. Capture timestamped local evidence, close the context and report the actual outcome. Do not retry an uncertain submission. No mobile or API adapter was used.

## 19 · Worked example from this run

TC03 demonstrates the difference between a saved link and a manual override. Garden started empty. Adding Food displayed a mixed state without inserting Food’s URL into the common field. Removing Food left Garden blank. The successful retry supports REG-1 at the UI level. It supplies no evidence about the URL received by Pinterest.
