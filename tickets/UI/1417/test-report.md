# PMS #1417 UI test report

| Run date | Environment | Browser | Google Business Profile |
| --- | --- | --- | --- |
| 9 December 2026 (IST) | `https://dev3.recurpost.com` | Microsoft Edge via Playwright CLI | MT Interiors |

## Executed checks

### Setup — Dev3 sign-in · PASS

1. Open Dev3 in a fresh browser session.
2. Enter the approved Appdev1 QA credentials and select **Log in**.
3. Retry in a fresh session with the updated Dev3 credential for `abhinandan@recurrpost.com`.
4. On the workspace picker, select **Continue to Your Account**.

| Expected result | Actual result |
| --- | --- |
| Dev3 accepts the QA login and opens the account dashboard. | Dev3 initially rejected the Appdev1 credentials. It accepted the updated Dev3 credential and opened the dashboard through workspace selection. |

[Sign-in screen](evidence/dev3-signin.png)

### UI-01 — Open the Google Business editor · PASS

1. In **My Workspace**, open **Manage social profiles**.
2. Find the connected **MT Interiors** Google Business Profile.
3. Open the profile menu and select **Edit business info**.

| Expected result | Actual result |
| --- | --- |
| A user who can manage the connected profile can open the editor and see the current profile values. | The editor opened for MT Interiors. It loaded the existing business description and primary phone and showed controls for regular hours, holiday hours, additional phones, website, and open status. |

[Profile menu](evidence/dev3-business-profile-menu.png), [business info editor](evidence/dev3-business-info.png)

### UI-02a — Add multiple holiday dates and cancel · PASS

1. In **Holiday hours**, select **25 December 2026** for **From** and **26 December 2026** for **To**.
2. Select **Add as closed** and count the rows in the draft.
3. Select **Cancel** and reopen **Edit business info**.

| Expected result | Actual result |
| --- | --- |
| The date range creates one closed row per day. Cancelling discards the draft. | Two **Closed all day** rows appeared. The editor displayed **No holiday hours yet** after reopening. |

[Holiday draft](evidence/dev3-holiday-draft.png)

### UI-03a — Save and restore the business description · PASS

1. Record the existing description.
2. Change `your dream interiors` to `your ideal interiors`, then select **Save to Google**.
3. Reopen the editor and compare the loaded description with the edit.
4. Put back the original description, save, and reopen the editor again.

| Expected result | Actual result |
| --- | --- |
| The edit saves and persists after reopening. Saving the baseline puts the original description back exactly. | RecurPost confirmed both saves. The edited description appeared after the first reopening, and the original description matched exactly after the second. Public propagation on Google Maps or Search was outside this check. |

[Edited description](evidence/dev3-description-readback.png), [restored description](evidence/dev3-description-restored.png)

### UI-06a — Cancel the permanent closure confirmation · PASS

1. Confirm the editor shows **Open** for MT Interiors.
2. Select **Permanently closed**, then **Save to Google**.
3. In **Mark as permanently closed?**, select **Keep it open**.
4. Cancel the editor, reopen it, and check the status and save request log.

| Expected result | Actual result |
| --- | --- |
| The app asks for confirmation before saving a permanent closure. Cancelling keeps the profile **Open** and submits no closure request. | The confirmation appeared and **Keep it open** dismissed it. The editor showed **Open** on reopening. The request log contained only the two earlier description saves. |

[Permanent closure confirmation](evidence/dev3-permanent-close-confirmation.png)

### UI-06b — Verify a recovery path before permanent closure · BLOCKED

1. Reopen **Edit business info** for MT Interiors and check its current status.
2. Inspect the response used by the editor for a listing-specific reopening eligibility value.
3. Compare the result with the RecurPost confirmation warning and Google's documented reopening flow.

| Expected result | Actual result |
| --- | --- |
| Before applying permanent closure, verify that this exact listing can be reopened and that the QA session has access to the recovery path. | Dev3 returned the listing successfully and the editor showed **Open**. The editor response exposed no `canReopen` or `reopenStatus` value. RecurPost warned that reopening from RecurPost may be unavailable. The Google account's recovery access for this listing remains unverified, so permanent closure was not submitted. |

[RecurPost confirmation](evidence/dev3-permanent-close-confirmation.png), [Google's reopening instructions](https://support.google.com/business/answer/15300571), [Google's listing eligibility field](https://developers.google.com/my-business/reference/businessinformation/rest/v1/accounts.locations#OpenInfo)

### UI-06c — Require typing CLOSE before permanent closure · PASS

Retest on 10 December 2026 (IST) on Dev3 with MT Interiors.

1. Open **Social profiles → MT Interiors → Edit business info** and verify the current status is **Open**.
2. Choose **Permanently closed** and open the confirmation. Check the confirm button with the text field blank.
3. Type `CLOS`, then type the final `E`. Check the button state after each input and after clearing the field.
4. Select **Keep it open**, cancel the editor, then reopen it and check the status.

| Expected result | Actual result |
| --- | --- |
| The confirmation asks the user to type `CLOSE`. The confirm button stays disabled until the full word matches. Cancelling preserves **Open**. | The dialog asked for `CLOSE` and described the match as case-sensitive. The button was disabled with the field blank and with `CLOS`, enabled after typing `CLOSE`, and disabled again after clearing the field. The final confirmation was never clicked. Reopening showed **Open**, with zero profile save requests. No history was deleted. |

[Confirmation with empty input](evidence/dev3-permanent-close-phrase-empty.png), [confirmation after typing CLOSE](evidence/dev3-permanent-close-phrase-entered.png)

### UI-08 — Social profile permissions for workspace members

Workspace **QA_GBP_Edit-Info-Testing** (Dev3), owned by `abhinandan+steeve@recurrpost.com`. MT Interiors was already linked, and the two approved QA members were already active. The owner assigned test-only roles to those members. The members ran their checks in independent Playwright sessions in parallel.

#### UI-08a — Social profiles ON, Edit social account settings ON · PASS

1. Assign the role with both permissions enabled to `abhinandan@recurrpost.com`.
2. Sign in as that member, select **QA_GBP_Edit-Info-Testing**, then open **Social profiles**.
3. Find MT Interiors, verify the card has **Settings**, and open **Edit business info** from its menu.

| Expected result | Actual result |
| --- | --- |
| The member can see Social profiles, find MT Interiors, and open its Google Business editor. | The member saw the sidebar link and profile, found both controls, and opened the editor. Business description, primary phone, website, and **Save to Google** were visible. The check ended before saving. |

[Role permissions](evidence/permissions-role-edit.png), [member editor](evidence/permissions-edit-allowed.png)

#### UI-08b — Social profiles ON, Edit social account settings OFF · PASS

1. Assign the role with only the main permission enabled to `abhinandan+abhi@recurrpost.com`.
2. Sign in as that member and open **Social profiles** in the same workspace.
3. Find MT Interiors and inspect its card and actions menu.

| Expected result | Actual result |
| --- | --- |
| The member can see the page and profile, while profile settings and Google Business editing are unavailable. | The sidebar page and connected MT Interiors card were visible. Its menu showed **Reconnect** and **Invite others to reconnect**. The card had no **Settings** control and its menu had no **Edit business info** action. |

[Role permissions](evidence/permissions-role-view.png), [member menu](evidence/permissions-edit-denied.png)

#### UI-08c — Social profiles OFF · PASS

1. Turn off the main permission on the test role and verify its edit sub-permission becomes disabled.
2. Assign it to `abhinandan@recurrpost.com`, then reselect the workspace in that member's session.
3. Check the sidebar and navigate directly to the normal `/manage-social-accounts` page.

| Expected result | Actual result |
| --- | --- |
| The sidebar hides Social profiles, and direct navigation denies access without showing MT Interiors. | The sidebar hid Social profiles. The direct request redirected to `/dashboard`, showed a message to ask the owner for **Social profiles** permission, and displayed no MT Interiors card. |

[Disabled permissions](evidence/permissions-role-main-off.png), [member access denial](evidence/permissions-main-off.png)

#### UI-08d — Grant edit access to the second member · PASS

1. Change `abhinandan+abhi@recurrpost.com` from the view-only test role to the test role with both permissions enabled.
2. Start a fresh session, select the same workspace, and reopen **Social profiles**.
3. Open **Edit business info** from the MT Interiors menu and cancel the editor.

| Expected result | Actual result |
| --- | --- |
| The second member gains access to **Settings** and the Google Business editor after the role change. | Both actions appeared. The first click did not show the editor. A read-only retry loaded the editor and the request returned HTTP 200. The member cancelled without saving. |

[Second member's edit menu](evidence/permissions-abhi-edit-allowed.png)

**Cleanup.** Both members stayed active. Verified their original **Publisher** and **Editor** roles after reloading the workspace. The two QA roles remained unassigned. The member tests made no changes to the Google Business Profile.

## Live follow-up on Dev3 and public Google

Used the exact **MT Interiors** listing opened by **View on Google** and checked the matching Google Search panel separately. Public verification below covers the observations made during this run. [Google Maps listing](https://www.google.com/maps/place/?q=place_id:ChIJaxZM_jdR4DsRvUp56wZTyAQ), [Google Search](https://www.google.com/search?q=MT+Interiors+Dindoli+Surat)

### UI-02b — Regular and holiday hours save · PASS in Dev3

1. Record all seven days as **Open 24 hours** and confirm there are no holiday rows.
2. Set Tuesday to **Closed**, add 25–26 December as closed holiday dates, and select **Save to Google**.
3. Reopen the editor. Open the exact public Maps listing in a separate browser and expand weekly hours.
4. Restore Tuesday to **Open 24 hours**, remove both holiday rows, save and reopen.

| Expected result | Actual result |
| --- | --- |
| Tuesday and both holiday rows persist after saving and appear publicly once Google publishes the update. Restoring the baseline returns the editor to seven 24-hour days and no holiday rows. | Dev3 accepted the save and reopened with Tuesday closed and both holiday rows. During the public check, Maps still showed Tuesday **Open 24 hours**, and the holiday changes were not observed. The restore succeeded and the editor reopened with seven 24-hour days and no holiday rows. |

[Dev3 read-back](evidence/dev3-hours-save-readback.png), [public Maps hours](evidence/google-maps-hours-after-save.png)

### UI-03a follow-up — Description on public Google · Change not observed

1. Save the same small description edit again and reopen to verify Dev3 read-back.
2. Check the matched public Maps listing and Google Search panel while the edit is saved.
3. Restore the original text and reopen the editor to verify it.

| Expected result | Actual result |
| --- | --- |
| The edited description appears on public Google once published. The original text can be restored. | Dev3 saved and read back the edit. Search still contained the original wording, and the Maps view checked showed neither wording. The original description was restored and verified in Dev3. |

### UI-03b — Primary phone, additional phones and website · PASS in Dev3

1. Enter the existing primary phone in international format, save and reopen.
2. Enter the reserved test URL `https://example.com/` and save. Reopen to verify it.
3. Add the reserved test numbers `+1 202-555-0147` and `+1 202-555-0168` in separate additional-phone fields, save and reopen.
4. Reload the matched public Google Maps listing and Google Search panel. Check for the test website and both numbers.

| Expected result | Actual result |
| --- | --- |
| Dev3 accepts the primary phone format without changing the number. The saved website and both additional phones persist, and public Google displays them after publication. | Dev3 accepted the primary phone and normalized it to the original display format. The website and both additional phones persisted after reopening. Neither public surface showed the test contact values during the check. The listing still offered to add a website and phone number. |

The website and both additional test phone values remain saved at the user's request. The original baseline for all three fields was blank. [Reserved example domain](https://www.iana.org/help/example-domains), [reserved nonworking numbers](https://www.nanpa.com/numbering/555-line-numbers)

[Dev3 contact fields](evidence/dev3-contact-test-data.png), [public Maps listing](evidence/google-maps-contact-after-save.png), [public Search check](evidence/google-search-contact-after-save.png)

### UI-04a — Holiday hours without regular hours · PASS

1. Mark all seven regular days closed in the draft.
2. Add holiday dates and select **Save to Google**.
3. Reopen the editor to verify the live hours and holiday baseline.

| Expected result | Actual result |
| --- | --- |
| The editor rejects the draft, explains that regular hours are required, and submits no save. | The editor displayed **Add regular hours before holiday hours**. No save request was made. Reopening showed the original hours and no holiday rows. |

[Validation evidence](evidence/dev3-holiday-no-regular-validation.png)

### UI-04b — 24-hour holiday period · FAIL

1. Add 25 December as a holiday date and turn off **Closed all day**.
2. Use the holiday time picker to select **Open 24 hours**, then save.
3. Check the submitted time range, save result and reopened editor. Remove the test row and verify the empty holiday baseline.

| Expected result | Actual result |
| --- | --- |
| An individual holiday period must be shorter than 24 hours. The UI should reject the full-day range and explain the validation error. | The form submitted `00:00` to `24:00` for 25 December. Dev3 reported a successful Google Business Profile update, and the holiday row persisted. No validation error appeared. The test row was removed and the empty holiday baseline was verified. |

[Dev3 evidence](evidence/dev3-holiday-24-hour-validation.png), [Google special-hours specification](https://developers.google.com/my-business/reference/businessinformation/rest/v1/accounts.locations#SpecialHourPeriod)

**9 December 2026 retest · FAIL (reproduced).** Signed in to Dev3 as `abhinandan@recurrpost.com` and opened **MT Interiors → Edit business info → Holiday hours** in a fresh session. Added **25 December 2026**, turned off **Closed all day**, selected **Open 24 hours**, and clicked **Save to Google**. The save returned HTTP 200 and the app showed **Your Google Business Profile was updated**. After reloading and reopening the editor, the new row still showed the range `00:00–24:00`. No validation error appeared. Public Google publication was not checked.

Removed only the temporary 25 December row, saved, and reopened the editor to confirm it was gone. The pre-existing 9 and 26 December rows remained. [Retest screenshot](evidence/dev3-holiday-24-hour-retest.png)

### UI-05 — Temporary closure and restore · PASS in Dev3

1. Confirm the editor shows **Open**, choose **Temporarily closed**, and save.
2. Reopen the editor and check the exact public Maps listing before restoring.
3. Select **Open**, save and reopen again.

| Expected result | Actual result |
| --- | --- |
| The temporary status persists and can be reverted to **Open**. Public Google shows the closure once published. | Dev3 read back **Temporarily closed** after saving, then **Open** after restoration. Public Maps still showed **Open 24 hours** during the temporary-close check. |

[Dev3 temporary status](evidence/dev3-temporarily-closed.png), [public Maps status check](evidence/google-maps-temp-close-check.png), [Dev3 Open restored](evidence/dev3-open-restored.png)

### UI-07a — Pending Google review notice · PASS

1. Reopen **Edit business info** during the live tests after a Google save.
2. Check for a notice about Google's review and compare the edited values with public Google.

| Expected result | Actual result |
| --- | --- |
| When Google reports an edit under review, the editor displays a clear pending-review notice. | Dev3 displayed **Google is reviewing a change** and explained that publication can take time. The notice remained visible after the contact-data saves. Public Google still showed the earlier public values during the checks. |

[Google review notice](evidence/dev3-google-pending-review.png)

### Additional validation — Invalid website · PASS

1. Enter `not a website` in the blank website field before saving the valid test URL.
2. Select **Save to Google** and check the message and request activity.

| Expected result | Actual result |
| --- | --- |
| The editor rejects the malformed website and submits no save. | RecurPost asked for a valid website address and made no save request. |

[Invalid website field](evidence/dev3-website-invalid.png)

## Remaining coverage

| Case | Prerequisite | Expected result | Actual result | Status |
| --- | --- | --- | --- | --- |
| UI-07b · Google changed the listing | Google must report an actual Google-originated update for the connected listing. | The editor shows the Google-update notice. | The pending-review notice was visible. The Google-update notice was not observed. | Blocked on Google state |
| Public propagation · Saved contact fields | Google completes review and publishes the test website and additional phones. | The matching public listing reflects the saved contact values. | The values were visible in Dev3 only during this run. | Pending publication |
| UI-06b · Permanent close and reopen | Verified listing-specific recovery path and user approval to run. | A permanent closure can be safely reverted. | This run excluded permanent closure. The earlier confirmation-and-cancel test remains recorded above. | Excluded from this run |

[UI test plan](test-plan.md)
