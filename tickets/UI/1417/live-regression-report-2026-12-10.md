# PMS #1417 · Live Google Business Profile editor regression

10 December 2026 (IST) · `https://social.recurpost.com` · Microsoft Edge via Playwright CLI · MT Interiors

## Live sign-in and editor · PASS

**Steps**

1. Open the live sign-in page and retry with the updated approved Social QA credential.
2. Open **Social profiles → MT Interiors → ⋯ → Edit business info**. Compare the linked Google Maps place with the approved test listing.

**Expected result**

The approved QA user can sign in and open the editor for the correct connected listing.

**Actual result**

The old local Social credentials were rejected. The updated credential for `abhinandan@recurrpost.com` worked. The editor opened on the approved MT Interiors listing and displayed the existing profile values with status **Open**.

## Description, website and phones · Save PASS, phone restore BLOCKED

**Steps**

1. Record the existing description, primary phone, website and both additional phones.
2. Save a small description edit, format the same primary number internationally, set `https://example.org/`, and enter two reserved test numbers. Reopen to verify.
3. Restore the recorded values. If the combined restore is rejected, retry description and website independently, then retry only the additional-phone restore.

**Expected result**

The edits save and persist after reopening. Original values can be restored in the editor.

**Actual result**

All the edits saved and were verified after reopening. The primary phone normalized to its starting display format. The combined restore was rejected because Google temporarily limited phone changes for the location. A separate restore succeeded for description and website. The phone-only restore was also rejected with the same Google message. After reopening, only the additional phones still differed from the starting baseline.

| Field | Starting values | Final live editor state |
| --- | --- | --- |
| Website | `https://example.com/` | `https://example.com/` restored |
| Additional phones | `+1 202-555-0147` and `+1 202-555-0168` | `+1 202-555-0154` and `+1 202-555-0176` still saved |

[Contact save read-back](evidence/live-2026-12-10-contact-readback.png), [Google phone limit in the editor](evidence/live-2026-12-10-phone-restore-blocked.png)

## Holiday display, schedule draft and validation · PASS for checks run

**Steps**

1. Open the existing full-day holiday row and inspect which time fields are visible.
2. Change a weekday, add two closed holiday dates and select **Temporarily closed** in a draft. Cancel and reopen.
3. In separate drafts, try saving an invalid website and holiday hours with all regular days marked closed. Guard the live save endpoint during both validation checks.

**Expected result**

A 24-hour holiday shows one clear value. The schedule and temporary status can be edited in a draft and discarded. Invalid inputs show a clear message before the app starts a save.

**Actual result**

The existing holiday showed one **24 hours** value and the closing field was hidden. Two new holiday rows and the temporary status appeared in the draft and were discarded on cancel. Both invalid drafts showed the expected messages and initiated zero save requests. Live schedule and temporary-status saves were deferred after Google blocked the phone restore.

## Typed permanent closure confirmation · PASS

**Steps**

1. Select **Permanently closed** and open its confirmation.
2. Check the confirm button with a blank input, `CLOS`, `close`, `CLOSE ` and exact `CLOSE`. Clear the input again.
3. Select **Keep it open**, cancel the editor, and reopen it.

**Expected result**

Only exact, case-sensitive `CLOSE` enables the button. Cancelling saves no closure and leaves the editor status **Open**.

**Actual result**

All disabled cases passed. Exact `CLOSE` enabled the button and clearing it disabled the button again. The final confirm button was never clicked. Reopening showed **Open** and the check triggered zero save requests. [Confirmation evidence](evidence/live-2026-12-10-close-confirmation.png)

## Google Maps and Search · Status mismatch observed

**Steps**

1. Open the exact public Maps listing during the contact save test.
2. After the description and website restore, check the public Maps listing again and find the matching Google Search listing.
3. Compare the public status with the live RecurPost editor status.

**Expected result**

Public Google shows the listing's published values. With editor status **Open** throughout this run, no live closure change is submitted.

**Actual result**

Maps briefly displayed the test website `example.org`. The later Maps and Search checks did not surface either test website. Both public surfaces showed **Temporarily closed** while the RecurPost editor read back **Open**. This was already visible during the contact test before any status draft check. This run submitted no temporary or permanent closure. The Google pending-review notice appeared after the contact save. A Google-originated update notice was not observed.

[Maps during contact save](evidence/live-2026-12-10-google-maps.png), [Maps recheck](evidence/live-2026-12-10-google-maps-recheck.png)

## Status mismatch recheck · Reproduced

**Steps**

1. In a fresh live RecurPost session, open **Edit business info** for the approved MT Interiors listing and read its status and any Google notices.
2. In a separate fresh public session, open the exact listing from **View on Google**. Check the corresponding Google Search result for the same Dindoli, Surat business.
3. Compare all three surfaces and cancel the editor.

**Expected result**

The open status for the same listing agrees in RecurPost, Google Maps and Google Search.

**Actual result on 10 December 2026 (IST)**

| Surface | Status |
| --- | --- |
| Live RecurPost editor | **Open** |
| Public Google Maps | **Temporarily closed** |
| Public Google Search | **Temporarily closed** |

The live editor loaded successfully. Neither a pending-review notice nor a Google-update notice was visible. The recheck issued zero profile save requests. The cause of the status mismatch remains unverified.

[RecurPost editor](evidence/live-2026-12-10-status-reverify-editor.png), [Google Maps](evidence/live-2026-12-10-status-reverify-maps.png), [Google Search](evidence/live-2026-12-10-status-reverify-search.png)

## Remaining work

Restore the two original additional phone values when Google accepts updates for the location. Recheck the public **Temporarily closed** status against RecurPost **Open**. Live write coverage for regular hours, new holiday periods and temporary status remains pending. [Dev3 reference run](regression-report-2026-12-10.md)
