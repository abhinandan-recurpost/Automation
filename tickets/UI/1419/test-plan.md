# PMS #1419 — Facebook Page profile editing UI test plan

**Run status** — Dev3 run and Facebook follow-up recorded. See the [test report](test-report.md) for results and remaining coverage.

The ticket covers editing a connected Facebook Page from RecurPost. Use [the GBP #1417 plan](../1417/test-plan.md) as the reference for checking the initial values, saving, reopening, verifying on the provider when visible, and restoring the baseline. Profile picture and cover photo changes are outside the current ticket scope.

## Setup

- Confirm the RecurPost QA environment with #1419 deployed. The ticket's Testing Server field is blank.
- Use an approved RecurPost QA account and a dedicated Facebook test Page. The positive fixture needs a connected Facebook user with the Page `MANAGE` task and the `pages_manage_metadata` grant. Prepare separate connected fixtures for the two permission scenarios when available.
- Record all six field values before editing. Use disposable contact details and an approved test website. Run cases sequentially with fresh browser contexts through the bundled `playwright-cli` skill. Restore edited values and verify restoration before continuing. If restoration fails, stop edits on that Page and record the affected fields.

## UI test cases

| Case | UI steps | Expected result |
| --- | --- | --- |
| FB-UI-01 | Sign in to RecurPost and open the profile editor for the connected test Facebook Page. | The editor identifies the selected Page and loads its current About, Description, Phone, Website, Emails and Hours. |
| FB-UI-02 | Change About to 99 characters and save. Reopen, replace it with exactly 100 characters, save again, then reload and reopen. | Both valid values save and persist exactly. Description retains its original value. |
| FB-UI-03 | Type or paste a 101-character About value. Try to save if the form allows it. | The editor enforces the 100-character limit during entry or shows a clear validation message at save. No value longer than 100 characters persists. If entry is rejected, the last saved value is preserved. |
| FB-UI-04 | Edit Description only with a two-line QA description. Save, reload, and reopen. | The full description persists and About retains its original value. |
| FB-UI-05 | Update Phone, then update Website in a separate save. Reopen after each save. | Each value persists and the edit preserves the other contact fields. |
| FB-UI-06 | Save a valid test email. If the editor offers multiple entries, add a second valid address, reopen, then remove only that second address and save. | The saved email list persists after each save and only the selected address is removed. Record the supported control when the UI exposes a single entry. |
| FB-UI-07 | Attempt to save a malformed email and an invalid website in separate attempts. Reopen after each attempt. | Each invalid value receives understandable feedback. The saved contact details are preserved. |
| FB-UI-08 | Change business hours across two days using controls offered by the editor, save, reload, and reopen. | The selected days and times persist. Other days retain their original hours. |
| FB-UI-09 | Try an incomplete hours range, such as a missing closing time, if the editor allows the attempt. | The UI prevents an incomplete range from being saved or explains how to correct it. Previously saved hours remain intact. |
| FB-UI-10 | Edit two fields, cancel or close without saving, and reopen. Then change two supported fields and save them together. | Unsaved changes are discarded. Both saved changes persist after a fresh read, and untouched fields retain their baseline values. |
| FB-UI-11 | Open a connected test Page using a Facebook user without the Page `MANAGE` task. Follow the editor flow as far as the UI allows. | RecurPost clearly explains the Page access requirement, without surfacing a raw Meta API error. The Page stays unchanged. |
| FB-UI-12 | Open a connected fixture where the Facebook user has `MANAGE` but the integration lacks `pages_manage_metadata`. Follow the editor flow as far as the UI allows. | The UI explains the missing Facebook permission or offers a clear reauthorization path. The Page stays unchanged. |
| FB-UI-13 | Compare a saved description, contact detail and hours with the corresponding fields on the dedicated Page in Facebook UI where these fields are visible. Then restore the baseline and verify it in both UIs where observable. | Observable Facebook values match the saved editor values. Record any propagation delay or visibility limitation separately. Restoration is verified. |

## Run evidence

During execution, save `test-report.md` and screenshots under this ticket folder. Record the environment, fixture roles, steps run, expected and actual values, and `PASS`, `FAIL`, `BLOCKED`, or `NOT RUN` for each case. Keep credentials, tokens and cookies out of evidence. Record missing permission fixtures and Facebook fields that cannot be independently observed as specific blockers.
