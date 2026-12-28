# PMS #1420 — Bluesky profile editing test cases

**Execution status** — Dev3 run completed. 15 passed, 2 failed, 4 blocked, 1 partial. See the [test report](test-report.md).

Use the fixtures, baseline and cleanup steps in the [test plan](test-plan.md). Unless a case identifies a different setup, start with a fresh browser context and the approved connected Bluesky QA account. Restore the baseline after each saved test change. Record each rerun in the Actual result section.

### BSKY-01 — Open the editor for the selected Bluesky account

**Steps**

1. Sign in to the QA build. Open **Social profiles** and select **Edit profile** for an already connected Bluesky QA account.
2. Compare the handle, display name, bio, pronouns, avatar and banner with the account’s baseline. Check any additional fields enabled in this build.

**Expected result**

The selected handle identifies the correct account and the editor shows its saved profile values. The existing connection opens the editor without an extra permission prompt.

**Actual result**

**PASS** — The editor loaded the selected @mbapu.bsky.social handle and the saved avatar. Display name, Bio, Pronouns, Website, Links and Pinned Post matched the starting profile. Editing opened from the existing connection without a reconnect prompt. [Editor baseline](evidence/dev3-editor-baseline.png)

### BSKY-02 — Save a display name at the 64-character boundary

**Steps**

1. Enter 63 ASCII characters in Display name and check the counter.
2. Enter 64 ASCII characters, save, reload, and reopen the editor.
3. Try to enter or paste 65 ASCII characters. Try saving if the editor retains all 65.

**Expected result**

The counter is accurate and the 64-character value persists. The editor enforces the maximum through input restriction or clear validation, and a 65-character value does not persist.

**Actual result**

**PASS** — The Display name counter showed 63 and 64 correctly. A 64-character value persisted after reload. The editor rejected 65 characters with a message naming the 64-character limit. [Boundary readback](evidence/dev3-name-boundary.png)

### BSKY-03 — Save a bio at the 256-character boundary

**Steps**

1. Enter 255 ASCII characters in Bio and check the counter.
2. Enter 256 ASCII characters, save, reload, and reopen the editor.
3. Try to paste 257 ASCII characters. Try saving if the editor retains all 257.

**Expected result**

The counter is accurate and the 256-character bio persists. The editor enforces the maximum and a 257-character bio does not persist.

**Actual result**

**PASS** — The Bio counter showed 255 and 256 correctly. A 256-character value persisted after reload. The editor rejected 257 characters with a message naming the 256-character limit. [Boundary readback](evidence/dev3-bio-boundary.png)

### BSKY-04 — Save pronouns at the 20-character boundary

**Steps**

1. Enter 19 ASCII characters in Pronouns and check the counter.
2. Enter 20 ASCII characters, save, reload, and reopen the editor.
3. Try to paste 21 ASCII characters. Try saving if the editor retains all 21.

**Expected result**

The counter is accurate and the 20-character value persists. The editor enforces the maximum and a 21-character value does not persist.

**Actual result**

**PASS** — The Pronouns counter showed 19 and 20 correctly. A 20-character value persisted after reload. The editor rejected 21 characters with a message naming the 20-character limit. [Boundary readback](evidence/dev3-pronouns-boundary.png)

### BSKY-05 — Count emoji and combining sequences as single graphemes

**Steps**

1. Paste `👩🏽‍💻🇮🇳é` into each of Display name, Bio and Pronouns. The final accented character uses `e` plus U+0301. Check each counter.
2. For each field, enter one emoji and enough ASCII letters to reach the field’s limit. Save the valid values and reopen.
3. Append one grapheme to each value in separate attempts. Check the counter and any validation before closing the draft.

**Expected result**

The sample counts as three graphemes in each field. Limit-length values persist without broken emoji or detached accent marks. The editor enforces each limit on paste and entry.

**Actual result**

**PASS** — The composite emoji and combining-accent sample counted as three graphemes in every field. Exact-limit grapheme values persisted. The editor rejected the extra grapheme for all three fields.

### BSKY-06 — Save display name, multiline bio and pronouns together

**Steps**

1. Open the connected QA profile and record the existing avatar, banner and website or link values.
2. Update the display name, two-line bio and pronouns in one save. Keep website or links and images untouched.
3. Reload RecurPost and reopen the editor. Check the saved fields and their values in the Bluesky profile where visible.

**Expected result**

All three text fields persist in the same save. Bio line breaks remain visible. The existing connection is sufficient and the unchanged profile fields retain their values.

**Actual result**

**PASS** — Display name, a two-line Bio and Pronouns saved together and matched the Bluesky record. Avatar, Banner and Website retained their saved values. [Combined save](evidence/dev3-combined-text-saved.png)

### BSKY-07 — Discard unsaved text and image changes

**Steps**

1. Edit two text fields and select a valid replacement image. Leave the changes unsaved.
2. Select **Cancel** or close the editor and discard the draft if prompted.
3. Reopen the editor and compare the fields and media with the original values.

**Expected result**

Reopening shows the original text and media. Bluesky still shows the saved profile.

**Actual result**

**PASS** — Cancel discarded two edited text fields and a staged banner. Reopening showed the baseline and the provider record CID stayed the same.

### BSKY-08 — Clear optional bio and pronouns without clearing adjacent fields

**Steps**

1. Use a QA account with saved bio and pronouns. Record its display name, avatar and banner.
2. Clear the bio and pronouns and save. Reload and reopen.
3. Compare the display name and media with the baseline.

**Expected result**

The two cleared fields remain blank after reload. Display name and media retain their original values.

**Actual result**

**PASS** — Seeded Bio and Pronouns, cleared both fields, and confirmed they remained blank after reload. Adjacent fields retained their values.

### BSKY-09 — Replace the avatar with a valid PNG

**Steps**

1. Select a valid PNG under the image size limit as the avatar and confirm the preview shows the selected file.
2. Save, reload, reopen the editor, and refresh the Bluesky profile.
3. Compare the banner with its baseline.

**Expected result**

The new avatar persists in both views. The banner retains its original value.

**Actual result**

**PASS** — PNG avatar persisted after reload and the public provider record contained the new avatar blob. The banner state stayed unchanged. Restored and verified the exact original avatar reference. [Avatar readback](evidence/dev3-save-avatar.png)

### BSKY-10 — Replace the banner with a valid JPEG

**Steps**

1. Select a valid JPEG under the image size limit as the banner and confirm its preview.
2. Save, reload, reopen the editor, and refresh the Bluesky profile.
3. Compare the avatar with its baseline.

**Expected result**

The new banner persists in both views. The avatar retains its original value.

**Actual result**

**PASS** — JPEG banner persisted after reload and the public provider record contained the new banner blob. The avatar stayed unchanged. Restored the original no-banner state. [Banner readback](evidence/dev3-save-banner.png)

### BSKY-11 — Save a JPEG avatar and PNG banner in one edit

**Steps**

1. Select a valid JPEG for the avatar and a valid PNG for the banner in the same edit.
2. Save once and wait for completion.
3. Reopen the editor and refresh Bluesky to check each image in its intended position.

**Expected result**

Both replacements persist and appear in the correct positions. Other saved fields retain their values.

**Actual result**

**PASS** — A JPEG avatar and PNG banner saved together and persisted in the correct provider fields. Restored both original media states and verified their references. [Combined media readback](evidence/dev3-save-avatar-banner.png)

### BSKY-12 — Reject unsupported file types for avatar and banner

**Steps**

1. Try a valid GIF or WebP and a non-image file separately in the avatar control.
2. Repeat the attempts in the banner control.
3. Check the message and the saved images. Check available request evidence for an upload attempt.

**Expected result**

Each control rejects the unsupported file before upload, with a clear message describing valid image formats. Both saved images stay intact.

**Actual result**

**PASS** — GIF and TXT fixtures were rejected for both fields. The UI said “Profile picture: choose a PNG or JPG image.” or “Banner: choose a PNG or JPG image.” The provider record stayed unchanged. [Validation](evidence/dev3-invalid-media.png)

### BSKY-13 — Enforce the 1,000,000-byte upload limit for both images

**Steps**

1. For the avatar, select a valid PNG or JPEG exactly 1,000,000 bytes and save. Reopen to verify it.
2. Try a valid image of 1,000,001 bytes and check the message and upload behavior.
3. Repeat both sizes for the banner. Check the saved media after each over-limit attempt.

**Expected result**

The exact-limit images can be saved. Over-limit images are rejected before upload with a clear size message, and the last saved images persist.

**Actual result**

**FAIL** — Both 1,000,000-byte images saved as 1,000,000-byte provider blobs. Both 1,000,001-byte source images were accepted and compressed to 8,722-byte provider blobs. This differs from the planned source-file rejection. The stored blobs stayed within the Bluesky limit. Restored both original media states.

### BSKY-14 — Keep saved values intact when a mixed edit contains an invalid image

**Steps**

1. Change Bio and stage a valid avatar. Attempt to add an unsupported or oversized banner.
2. Check the banner error and leave the form without saving the valid draft fields.
3. Reload RecurPost and Bluesky and compare all saved values with the baseline.

**Expected result**

The invalid banner is rejected with clear guidance. The unsaved bio and avatar drafts have no effect on the saved profile.

**Actual result**

**PASS** — An invalid banner showed “Banner: choose a PNG or JPG image.” Cancelling the mixed draft preserved the original provider record.

### BSKY-15 — Show a clear error and allow retry after an image upload failure

**Precondition**

Requires a QA fixture that can make the upload fail independently of profile saving.

**Steps**

1. Use the approved QA failure fixture for the image upload stage. Edit Bio and select valid replacement images.
2. Attempt to save and record the visible error. Reload both views and compare the profile with the baseline.
3. Remove the failure condition and retry the same update. Reopen to verify the result.

**Expected result**

The UI explains that the upload failed and the original profile stays intact. A retry with a healthy connection saves the intended values.

**Actual result**

**BLOCKED** — Dev3 had no approved fixture to fail the provider upload step independently of the profile write.

### BSKY-16 — Preserve the saved profile when the write fails after image upload

**Precondition**

Requires a QA fixture that can reject the write after a successful upload.

**Steps**

1. Use a QA fixture that allows successful blob upload and rejects the subsequent profile write. Select valid images and edit Bio.
2. Save and capture the visible failure. Read the profile again using RecurPost and the authorized record view.
3. Restore the fixture to healthy and retry the update.

**Expected result**

The UI reports that the profile save failed. The old avatar, banner and text remain attached to the profile. A healthy retry updates the profile once.

**Actual result**

**BLOCKED** — Dev3 had no approved fixture to reject the provider write after a successful blob upload.

### BSKY-17 — Show consistent connection errors for single-field and combined saves

**Precondition**

Requires a controlled QA connection or failure fixture. Use approved traffic or traces to confirm the compared failures have the same cause.

**Steps**

1. Use the same approved expired or revoked QA connection state in fresh sessions. Try a display-name-only, a bio-only, and a pronouns-only save separately.
2. Try changing display name, bio and pronouns together while leaving website or links and images untouched.
3. Under the same failure condition at the same operation, try a text-plus-website/link edit if enabled. Compare the exact API error exposed to the browser and the UI message across attempts. Reopen to verify the baseline.

**Expected result**

For the same confirmed authentication failure, each affected edit shows consistent, actionable connection guidance. The saved fields remain intact. If the editor itself cannot load, capture the load error and mark the save comparison blocked.

**Actual result**

**BLOCKED** — The connected Bluesky account had a working session. No separate expired or revoked connection was available for comparing authentication messages across save combinations.

### BSKY-18 — Preserve unedited fields on the existing Bluesky profile record

**Precondition**

Requires approved access to a sanitized record read or backend trace. Mark fields absent from the fixture separately.

**Steps**

1. Capture the baseline of the selected account’s `app.bsky.actor.profile` record at key `self` through an authorized read-only check. Use a fixture with populated metadata.
2. Edit only Display name in RecurPost and save. Read the same record again.
3. Compare all unchanged record fields, including any existing labels, `joinedViaStarterPack`, `pinnedPost`, `links` and `createdAt`.

**Expected result**

The same profile record reflects the display name change. Unedited field values, references and link ordering are preserved. Record preservation is verified using provider readback or a QA trace.

**Actual result**

**PARTIAL** — The same profile record retained its record type, avatar reference and createdAt on a display-name-only update. Separate text-only saves preserved populated link references and a pinned-post reference. No fixture had labels or joinedViaStarterPack populated.

### BSKY-19 — Keep the edit scoped to the selected Bluesky account

**Precondition**

Requires two approved connected Bluesky QA accounts.

**Steps**

1. Use two connected Bluesky QA accounts with distinct handles and profile values.
2. Open the editor for account A, change its bio, and save. Reopen account A and inspect account B separately.
3. Compare both accounts in RecurPost and Bluesky.

**Expected result**

Only account A receives the new bio. Account B retains its original profile and the editor always identifies the selected handle.

**Actual result**

**BLOCKED** — The main, Steeve and Abhi Dev3 accounts showed the same connected Bluesky handle. The +00 account opened Add Social Accounts with no connected Bluesky profile. A second connected Bluesky QA handle was unavailable.

### BSKY-20 — Save a website or edit profile links using the approved storage behavior

**Precondition**

Conditional on the Website/Links scope decision. Apply the 10-link limit only to Links.

**Steps**

1. Confirm whether the build supports legacy Website, Links, or both. Record existing values before editing.
2. Save an approved HTTPS URL through the enabled control. If Links are supported, add or reorder links and reopen to verify their order.
3. Try a malformed URL. For Links, also exercise 10 versus 11 links. Compare the saved UI and the record fields defined by the scope decision.

**Expected result**

Valid values persist in the approved field or fields. Invalid input gets clear feedback. Links support up to 10 ordered entries where implemented, and an invalid edit preserves existing values.

**Actual result**

**FAIL** — Website and two reordered links persisted in the UI and provider record. A text-only save preserved the links. The editor capped the draft at ten links. Submitting a malformed link together with valid edits changed the saved record. The recorded retest converted the first address to https://not-a-url, showed success, and saved all ten rows. The original Website, Links and Display name were restored. [Website and links readback](evidence/dev3-website-links-readback.png) · [Video retest](evidence/dev3-bsky-20-reproduction.mp4)

### BSKY-21 — Change a pinned post only when pinned-post editing is enabled

**Precondition**

Conditional on the Pinned Post scope decision and the selected interaction.

**Steps**

1. Prepare two existing posts owned by the QA account and record the current pin. Open the supported pinned-post selector.
2. Select an eligible post, save, and refresh the Bluesky profile. If the UI supports clearing the pin, exercise it and then restore the baseline.
3. Verify the selected post identity and its saved URI/CID with authorized record readback where available.

**Expected result**

The chosen post becomes the pinned post, its reference matches the selected post, and other profile data persists. Clearing behaves as specified when enabled.

**Actual result**

**PASS** — The selected existing QA post persisted after reload with a Bluesky URI and CID. A text-only edit preserved that pinned-post reference. Restored the original no-pin state. [Pinned-post readback](evidence/dev3-pinned-post-readback.png)

### BSKY-22 — Use the editor on desktop and mobile without losing form controls

**Steps**

1. Open the same QA profile in a desktop browser and a fresh mobile viewport session.
2. On both, reach each text field, its counter, image inputs, validation, Cancel and Save. Use one over-limit text attempt per viewport.
3. Cancel or close the drafts and verify the original profile.

**Expected result**

The editor, controls and error text remain accessible without horizontal overflow hiding actions. Mobile and desktop enforce the same limits and leave the saved profile intact after cancellation.

**Actual result**

**PASS** — The editor controls were reachable at 1280px and 390px. Both viewports showed the same 20-character Pronouns validation and preserved the saved value after rejection. [Desktop](evidence/dev3-editor-desktop.png) · [Mobile](evidence/dev3-editor-mobile.png)

