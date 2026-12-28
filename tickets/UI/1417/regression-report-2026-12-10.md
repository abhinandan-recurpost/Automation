# PMS #1417 · Google Business Profile editor regression

| Date | Environment | Browser | Profile |
| --- | --- | --- | --- |
| 10 December 2026 (IST) | `https://dev3.recurpost.com` | Microsoft Edge via Playwright CLI | MT Interiors |

No regressions were found in the exercised editor flows after the **CLOSE** confirmation change. The final read-back matched the values recorded at the start of this run, including both existing holiday rows and the previously saved contact test data. MT Interiors ended in **Open** status.

## Editor load and contact information · PASS

**Steps**

1. Sign in as the approved QA user and open **Social profiles → MT Interiors → ⋯ → Edit business info**.
2. Record the existing description, regular hours, holiday rows, open status, phones and website.
3. Make a small description edit, enter the existing primary number in international format, and change the two reserved test numbers and test website.
4. Save, reopen, verify the edited values, then save the original values and reopen again.

**Expected result**

The editor loads current values. Normal contact and description saves succeed without a close confirmation. The edits persist on reopen and the starting values can be restored.

**Actual result**

Both saves succeeded. The edited description, test website and two additional phones appeared after reopening. The primary number normalized to its starting display format. The schedule and status matched the baseline throughout. The final read-back matched all starting contact and description values. [Contact read-back](evidence/regression-2026-12-10-contact-readback.png)

## Regular hours and multiple holiday dates · PASS

**Steps**

1. Temporarily set Monday to **Closed** and add 27–28 December 2026 as closed holiday dates.
2. Save and reopen the editor. Check Monday, the new holiday dates and the existing holiday rows.
3. Put Monday back to 24 hours, remove only the two test holiday rows, save and reopen.

**Expected result**

Regular hours and multiple holiday dates save together. The editor preserves the existing holiday rows and reloads the starting schedule after restoration.

**Actual result**

Monday and both new holiday dates saved and persisted. The existing holiday rows were retained. Restoring Monday and removing the two test rows returned the schedule to the starting values. [Hours read-back](evidence/regression-2026-12-10-hours-readback.png)

## Holiday row set to Open 24 hours · PASS

**Steps**

1. Add a new holiday date and uncheck **Closed all day** on that row.
2. Select **Open 24 hours** in the holiday time picker, save and reopen.
3. Check the visible time controls, then remove the test row, save and reopen.

**Expected result**

The saved holiday row communicates all-day opening with one unambiguous value.

**Actual result**

The fresh holiday row displayed a single **24 hours** value, with the closing field hidden. The previously reported display of two visible midnight values did not recur. The test row was removed and the original holiday rows were restored. [24-hour read-back](evidence/regression-2026-12-10-new-24hour-readback.png)

## Invalid website and holiday hours without regular hours · PASS

**Steps**

1. Enter a malformed website and select **Save to Google**. Record the validation message and check that no save request starts.
2. Reload the editor, mark every regular day closed in the draft while holiday rows are present, and select **Save to Google**.
3. Cancel the draft and reopen the editor.

**Expected result**

The editor explains each invalid draft, makes no save request and preserves the saved profile.

**Actual result**

The editor requested a valid website address and separately explained that regular hours are required before holiday hours. Neither attempt initiated a save request. Reopening loaded the original website and hours.

## Temporary closure and restore · PASS

**Steps**

1. Confirm the starting status is **Open**.
2. Save **Temporarily closed** and reopen the editor.
3. Save **Open** and reopen again.

**Expected result**

Temporary closure saves without requiring `CLOSE`, and both status transitions persist after reopening.

**Actual result**

Both saves succeeded. Reopening first showed **Temporarily closed**, then **Open** after restoration. The typed confirmation did not appear for either transition. [Temporary status read-back](evidence/regression-2026-12-10-temporary-status.png)

## Permanent closure typing and cancellation · PASS

**Steps**

1. Select **Permanently closed** in the editor and open the confirmation dialog.
2. Check the confirm button with the input blank, then enter `CLOS`, `close`, `CLOSE `, and exact `CLOSE`. Clear the field again.
3. Select **Keep it open**, cancel the editor, and reopen it to check the status.

**Expected result**

The final confirm button enables only for exact, case-sensitive `CLOSE`. Cancelling keeps the listing **Open** and submits no profile update.

**Actual result**

The button stayed disabled for empty, partial, lowercase and trailing-space inputs. Exact `CLOSE` enabled it, and clearing the field disabled it again. **Keep it open** dismissed the dialog. The listing reopened as **Open** with zero save requests from the confirmation check. [Typed confirmation](evidence/regression-2026-12-10-close-confirmation.png)

## Google review and public Maps · OBSERVED

**Steps**

1. Check the editor for a Google review notice after the normal saves.
2. Open the exact MT Interiors listing in a separate public Google Maps session.
3. Reopen the Dev3 editor after all test restores and compare it with the recorded baseline.

**Expected result**

Dev3 shows the pending-review notice when Google provides that state. Public Maps displays the published state. The original editor data is recoverable after the run.

**Actual result**

The pending-review notice was visible during the run and at the final read-back. Maps showed MT Interiors as **Open 24 hours** during the spot check. The Dev3 read-back matched the starting description, website, primary phone, additional phones, status, regular hours and holiday rows. A Google-originated update notice was not observed. The public Maps spot check covered listing status. The member-role matrix was tested in the previous UI run. [Public Maps](evidence/regression-2026-12-10-google-maps.png), [previous UI report](test-report.md)