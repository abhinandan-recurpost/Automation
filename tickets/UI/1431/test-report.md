# PMS #1431 — Facebook Inbox hide and unhide

**Run date** — 14 December 2026 IST  
**Browser** — Chrome through the bundled Playwright CLI, with an isolated session for each environment  
**Fixture** — Steffen Fitnes Facebook Page and the existing QA comment “hii” by Steffen John on Appdev1

## Staging — BLOCKED

Opened **Inbox → Social inbox → Steffen Fitnes** on `https://staging.recurpost.com`. Checked **To Review**, **Assigned** and **Reviewed**, then selected **Comments**. The Inbox showed **Nothing here**. A second approved QA account also exposed no comment in its default workspace. Inbox navigation did not complete in the two accessible named QA workspaces checked under that account.

The Staging baseline requires an existing Facebook Page comment visible in its Inbox. With the tested setup, there was no valid comment on which to inspect the original action menu. [Staging empty state](evidence/staging-comments-empty.png)

## Appdev1 — PASS for the core Inbox flow

1. Opened **Inbox → Social inbox → Steffen Fitnes** on `https://appdev1.recurpost.com` and selected the test comment.
2. Chose **Hide comment**. The browser saw HTTP 200 on `POST /inbox/manage_comment_hidden`. The comment displayed the **Hidden** message and **Show comment** without a full-page reload.
3. Reloaded and reopened the comment. **Hidden** and **Show comment** persisted.
4. Chose **Show comment**. The RecurPost response returned HTTP 200 and application status 200 with “Comment is visible again on Facebook.”
5. Reloaded and reopened the comment. **Hide comment** returned and the **Hidden** message was gone. The QA comment was restored to its original visible state.

[Hide action](evidence/appdev1-hide-action.png) · [Hidden state](evidence/appdev1-hidden-state.png) · [Restored action](evidence/appdev1-unhide-restored.png)

## Coverage limits

The public Facebook post opened in a signed-out browser and displayed a login prompt. The independent Facebook-side visibility check remains unverified. The observed network responses came from RecurPost. See the follow-up below for fixture checks on restricted roles and deleted comments. A Page-authored comment also exposed reply and delete while the Hide control was absent. Its eligibility was not established.

[Meta Graph API comment reference](https://developers.facebook.com/docs/graph-api/reference/comment/)

## Appdev1 follow-up

### Existing Facebook-hidden comment — BLOCKED

Reopened the five Steffen Fitnes comments visible in **To Review** with **All** selected. Each comment detail request returned HTTP 200. No inspected comment showed **Hidden** or **Show comment**. **Assigned** and **Reviewed** exposed no matching comment rows in the filtered view. Facebook’s public post view previously required sign-in. The fixture needed is a comment hidden directly on Facebook that remains available in RecurPost Inbox.

### Restricted member — BLOCKED at the comment level

Signed in separately as the approved Steeve and Abhi QA members. In **QA_join-Now_Emial_invitation**, neither had the Inbox sidebar entry. In the owner view, this workspace had no Facebook Page in Social Inbox and showed **Permission Required to Access Inbox**. The **Copy of My Workspace** fixture was also checked with Steeve and the main QA login. Both views omitted the Inbox entry. These observations verify that Inbox access is absent in the tested views. The requested case needs a member who can read a Facebook Inbox comment with Reply and Delete disabled so Hide can be checked on that same comment. [Restricted workspace view](evidence/appdev1-followup-steeve-workspace.png)

### Deleted Facebook comment — BLOCKED

None of the five inspected Inbox comments showed an unavailable or deleted state. Each loaded comment detail. The fixture needed is an Appdev1 Inbox row whose Facebook comment has already been deleted and whose Hide action can still be attempted.

