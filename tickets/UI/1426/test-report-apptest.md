# #1426 · Turn off commenting on Instagram posts

**Environment** — Apptest, My Workspace  
**Run date** — 21 December 2026  
**RecurPost login** — `abhinandan@recurrpost.com`  
**Composer profile** — `weir.dshakshi/` (Personal Profile)  
**Status** — Partial. Composer and Reel draft checks passed. Instagram Feed publication and its public comment restriction notice were verified on the connected Business Profile.

## IG-1426-01 — Feed default

**Steps**
1. Open a one-off post, select the Instagram profile and open Customize → Instagram.
2. Leave Feed selected and read Turn off commenting in Instagram options.

**Expected result** — The switch is visible and off by default.

**Actual result** — PASS. Feed displayed the switch unchecked.

## IG-1426-02 — Reel switch

**Steps**
1. Select Reels and upload a compatible MP4.
2. Check Turn off commenting and inspect Reel options.

**Expected result** — The switch is available and can be enabled.

**Actual result** — PASS. The composer showed one Reel video and the switch checked.

## IG-1426-03 — Story-only switch visibility

**Steps**
1. Enable the switch in Feed.
2. Select Story only. Then switch to Reels.

**Expected result** — Story-only hides the switch. Reels makes the option available again.

**Actual result** — PASS. Story hid the switch. The UI restored its checked state for Reels. Story publishing and its payload were unverified.

## IG-1426-04 — Carousel switch

**Steps**
1. In a new composer, select Instagram Feed and add two images.
2. Check the default and enable Turn off commenting.

**Expected result** — The switch is available, starts off and can be enabled for a carousel.

**Actual result** — PASS. Two image previews were visible. The switch defaulted to off and changed to on. [Composer evidence](evidence/apptest-carousel-switch.png)

## IG-1426-05 — Persist switch and first comment when saving a Reel draft

**Steps**
1. Enable Turn off commenting on a video Reel.
2. Enter `QA #1426 first comment` and save as draft.
3. Edit the saved draft, reopen the Instagram tab and read back its settings.

**Expected result** — Reel format and comment settings survive save and edit. Any conflict between first-comment and disabling comments should be handled explicitly at publish time.

**Actual result** — PASS for draft persistence. The saved QA draft reopened as Reel with the switch checked and the first comment intact. Publish-time ordering is unverified.

## IG-1426-06 — Verify comment behavior on Instagram

**Steps**
1. Publish approved Feed, Reel and Carousel QA fixtures with the switch on.
2. Confirm commenting is unavailable on Instagram. Publish an off control and confirm commenting stays available.
3. Verify the first-comment ordering and the published status and error message if disabling comments fails.

**Expected result** — Instagram reflects the selected behavior, and a comment-setting failure leaves the post published with clear feedback.

**Actual result** — Feed verified on the follow-up. `@steffen__heree` showed Connected in Apptest. Published one Feed image with only this profile selected and Turn off commenting checked. Waited for History to show Published at 4:15 PM IST. Opened View on from the History row's social profile details and matched the handle and caption on Instagram. The signed-out post displayed “Comments on this post have been limited.” No comment composer was visible in that view. A signed-in comment attempt and the underlying Meta flag remain unverified. No Reel, Carousel, first-comment or off-control live variant was submitted in this follow-up. [Apptest History](evidence/apptest-feed-published.png) · [Instagram post](https://www.instagram.com/p/DhNS0SCDbAI/) · [Comment notice](evidence/instagram-feed-comment-notice.png)

## Remaining regression coverage

Scheduled-edit persistence, library, copy, bulk and duplicate flows, provider permissions, failure logging and the optional Inbox toggle remain unverified.

## Live Reel, Carousel and first-comment follow-up

**Fixture** — `@steffen__heree` on Apptest via `abhinandan@recurrpost.com`. Only that Instagram profile was selected for each post. Matched each caption on Instagram using the History link.

### IG-1426-07 — Carousel with commenting disabled

**Steps** — Select Feed, attach two images, enable Turn off commenting and publish. Wait for History → Social profile details → View on.

**Expected result** — Carousel publishes. Instagram shows commenting restricted.

**Actual result** — PASS for the public view. History showed Published. Instagram displayed “Comments on this post have been limited.” [Carousel on Instagram](https://www.instagram.com/p/DhNTM7bngvX/)

### IG-1426-08 — Reel with commenting disabled

**Steps** — Select Reels, attach the short video, enable Turn off commenting, leave First Comment empty and publish. Wait for the History link and inspect Instagram.

**Expected result** — Reel publishes with commenting restricted.

**Actual result** — PASS for the public view. History showed Published. Instagram displayed “Comments on this post have been limited.” [Reel on Instagram](https://www.instagram.com/reel/DhNTe7qpkdp/)

### IG-1426-09 — Combine Turn off commenting with First Comment

**Steps** — Create a Reel. Enable Turn off commenting, enter `QA #1426 first comment ordering`, publish and inspect History activity and the Instagram post after processing.

**Expected result** — Post the first comment before disabling comments or explicitly inform the user which option will be skipped.

**Actual result** — Reel published. After a reload, Instagram displayed “No comments yet” and “Comments on this post have been limited.” The public view did not show the supplied first comment. RecurPost History showed the successful publish event with no visible warning about a skipped or failed first comment. This is a suspected feedback gap. The public view cannot establish whether Instagram hid an existing comment or RecurPost skipped or failed to post it. [Reel on Instagram](https://www.instagram.com/reel/DhNTNR9vSww/)

### IG-1426-10 — Signed-in comment attempt

**Steps** — Open a verified restricted post using an authenticated Instagram viewer who can normally comment and check whether they can submit a comment.

**Expected result** — Instagram prevents the viewer from commenting.

**Actual result** — Blocked. The QA browser had a signed-out Instagram view. RecurPost Social Inbox showed Permission Required for this profile. The public restriction notice was verified separately.

### IG-1426-11 — Reel with commenting enabled and a first comment

**Steps** — Publish a Reel with Turn off commenting unchecked and `QA #1426 control first comment` in First Comment. Wait for the History link and check Instagram.

**Expected result** — The Reel publishes, Instagram allows normal commenting, and the first comment appears.

**Actual result** — The initial attempt showed the generic “Something in this post does not work on Instagram.” Retrying the same composer state succeeded. The published Reel showed “Log in to like or comment,” with no restriction notice. Instagram still showed “No comments yet” after reload. The missing first comment also occurs with the switch off, so it is not isolated to disabling comments. [Control Reel](https://www.instagram.com/reel/DhNTrpkhE_V/) · [Public comment section](evidence/instagram-DhNTrpkhE_V-comments.png)

### IG-1426-12 — Persist Turn off commenting through Kanban stages

**Steps**
1. In Apptest, sign in as `abhinandan@recurrpost.com` and open My Workspace → Calendar → Kanban. Create “QA #1426 Kanban comments persistence” in Ideas.
2. Choose Turn into Post. Select only `@steffen__heree`, customize Instagram Feed with a QA image, enable Turn off commenting and move the post to Writing.
3. Reopen the card from Writing → Edit Post → Instagram. Read the switch before changing anything. Move to Manager Review, reopen and repeat the readback.
4. Set a future QA time, move to Client Review with the urgent email option off and repeat the readback. The activity log confirmed that no ready-for-review email was sent because the workspace has no client email.
5. Use the owner's Approve on behalf of client action to move to Scheduled, reopen and repeat the readback.

**Expected result** — The saved switch remains On across every post stage for the same account.

**Actual result** — PASS. The Ideas stage has no post customization field. After conversion the switch was checked, with `@steffen__heree` selected, on all four readbacks. No reset was observed. The QA post was removed from Queue after verification, and a reload confirmed it was no longer listed. No Kanban test post was published.

[Writing](evidence/kanban-writing-comments.png) · [Manager Review](evidence/kanban-manager-review-comments.png) · [Client Review](evidence/kanban-client-review-comments.png) · [Scheduled](evidence/kanban-scheduled-comments.png)

### IG-1426-13 — One-off bulk CSV

**Steps** — In Apptest My Workspace, open Share a post → Upload CSV file. Download and upload the unmodified sample, select `@steffen__heree`, generate preview, and edit the sample Instagram row. Enable Turn off commenting, save the row and reopen it.

**Expected result** — The sample imports and the Instagram setting remains enabled after saving the bulk edit. CSV mapping should include the option if CSV-driven commenting control is intended.

**Actual result** — Six rows appeared in preview. The sample and mapping dropdown offered no Turn off commenting field. The selected row defaulted to Off and reopened On after manual edit and Save. The sample also produced three Media Required errors and one warning that a row supplied 30 media items against the limit of 20. The sample preview was not scheduled. [Downloaded CSV](evidence/apptest-oneoff-sample.csv) · [Switch evidence](evidence/apptest-bulk-oneoff-toggle.png)

### IG-1426-14 — Library bulk CSV

**Steps** — In the dedicated QA 1426 IG Bulk Comments library, use Import CSV to download and upload the unmodified Library sample. Generate preview, open its Instagram sample row, enable Turn off commenting, add the rows to the library and reopen that row from the saved library list.

**Expected result** — The sample imports and the Instagram setting remains enabled after the item is saved to the library. CSV mapping should include the option if CSV-driven commenting control is intended.

**Actual result** — Six rows saved to the dedicated library. The sample and mapping dropdown offered no Turn off commenting field. The selected row defaulted to Off and reopened On in the saved Library editor. The QA library has no recurring time slots, and nothing was published from it. [Downloaded CSV](evidence/apptest-library-sample.csv) · [Reopened switch](evidence/apptest-bulk-library-reopened.png)
