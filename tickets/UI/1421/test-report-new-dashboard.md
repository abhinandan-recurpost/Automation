# #1421 · New dashboard QA

**Environment** — new.recurpost.com, My Workspace, 22 December 2026  
**Account** — `abhinandan@recurrpost.com` (owner)  
**Status** — Partial regression run with confirmed failures.

## DASH-01 — Mode switcher and dashboard layouts

**Steps** — Open Calendar and inspect the mode switcher. Switch between Month, Week, List, Instagram Grid, Drafts and Kanban.

**Expected result** — The redesign shows Schedule, Drafts with count and Kanban. History is folded into Schedule. Each layout opens.

**Actual result** — Layouts opened and the switcher had no separate History mode. The redesigned view was labeled **Queue** instead of **Schedule**, as specified in the ticket. Drafts displayed a count of 16. Kanban displayed its board after clearing an inherited profile filter.

## DASH-02 — Failed and Past results status shortcuts

**Steps** — Click Review beside the failed count in List. In Month open status options and select Past results.

**Expected result** — Review selects Failed. Past results selects the published and failed status groups.

**Actual result** — PASS. Review changed the status to Failed and displayed failed rows. Past results checked Published and Failed. [Failed list](evidence/failed-list.png)

## DASH-03 — Failed status resets on reload

**Steps** — Open Week, click Review on the failed count, confirm the status is Failed and reload the page.

**Expected result** — The Failed status and Week layout persist.

**Actual result** — FAIL. Week persisted, while Failed reset to All posts. [Before reload](evidence/status-before-reload.png) · [After reload](evidence/status-after-reload.png)

## DASH-04 — Applied profile filter is lost on reload

**Steps** — Open Filters, search Profiles for `yapper`, select it, click Apply, switch to Week and reload.

**Expected result** — The selected profile continues to restrict the results, and Filters displays one active selection.

**Actual result** — FAIL. Filters displayed a count of one and displayed a narrower result set before reload. After reload, the badge disappeared and posts from other profiles returned. The Profiles, Labels and Libraries tabs all opened. Labels showed an empty state and Libraries listed available libraries. [Filter panel](evidence/desktop-filters.png)

## DASH-05 — Week period navigation and persistence

**Steps** — Open Week. Select Next, reload and select Today.

**Expected result** — Next changes the displayed week, reload keeps it and Today returns to the current week.

**Actual result** — PASS. 21–27 December advanced to 28 December–3 January and persisted on reload. Today returned to 21–27 December.

## DASH-06 — Instagram Grid and mobile width

**Steps** — Open Instagram Grid with no profile selected. Use Select a profile and apply Sakshi Sharma. At 390 × 844, open Grid and List.

**Expected result** — Grid gives a clear no-profile state, then loads the chosen Instagram profile. The page should remain usable at mobile width.

**Actual result** — The no-profile state and profile selection worked. The selected grid showed Sakshi Sharma and a refresh control. Grid and List had no horizontal page overflow at 390 pixels. List showed date-grouped scheduled posts. Small-screen visual parity across all states was not assessed. [Mobile Grid](evidence/mobile-grid.png) · [Mobile List](evidence/mobile-list.png)

## DASH-07 — Draft bulk selection and delete confirmation

**Steps** — Open Drafts, check two rows and click Delete in the bulk bar. Read the confirmation and close it.

**Expected result** — The bulk bar shows two selected items and the confirmation identifies the selected drafts.

**Actual result** — FAIL for confirmation details. The bulk bar showed “2 selected,” Clear, Select all and Delete. The confirmation was a generic singular “Delete post” dialog and omitted the names, dates, profiles and selection count. Closed it without deleting. [Confirmation](evidence/drafts-bulk-confirm.png)

## DASH-08 — Scheduled detail control

**Steps** — Open List and click the time on a scheduled row.

**Expected result** — Scheduled details open for the selected post.

**Actual result** — The detail pane opened and showed 22 December 2026 and four profiles. Profile information was still loading during the captured check. No scheduling change was made.

## Unverified coverage

Design parity with the referenced design files, legacy History URLs, edit/save persistence, drag and drop, retry, delete execution, select-all persistence, role restrictions, paused and onboarding states, and 500+ profile performance were outside this run.
