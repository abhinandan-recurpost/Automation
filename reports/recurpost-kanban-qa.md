# RecurPost Staging Kanban QA

Tested 8–9 December 2026 with Playwright MCP in **Kanban QA 2026-12-08**. Each account used a separate browser session. The workspace has no connected social profiles. No posts were published or scheduled.

## Staging test accounts

| Account variable | Display name | Workspace role | Bugs reproduced |
| --- | --- | --- | --- |
| `RECURPOST_OWNER_EMAIL` | Abhinandan Tiwari | Account Owner | KANBAN-01, KANBAN-02, KANBAN-04, KANBAN-05, KANBAN-07; configured QA roles for KANBAN-06 |
| `RECURPOST_PUBLISHER_EMAIL` | Steeve Roggers | Publisher | KANBAN-03, KANBAN-07 |
| `RECURPOST_WRITER_EMAIL` | Abhinandan | Writer | KANBAN-06 |
| `RECURPOST_CONTRIBUTOR_EMAIL` | Abhi Tiwari | Contributor | KANBAN-06 |

## Findings

### KANBAN-01 — Unscheduled draft is described as scheduled

**Account and fixture** — `RECURPOST_OWNER_EMAIL` (Account Owner). Open **QA video upload reproduction** in **Manager Review** to inspect the saved reproduction directly.

1. In Kanban, create an idea and select **Turn into Post**.
2. Enter a caption and choose **Move to Content Creation**.
3. Open the card. Repeat after choosing **Move to Manager Review** and reloading.

**Expected** — The card describes client approval without implying the post has a schedule.

**Actual** — The card shows **No schedules yet** and **Approval skipped. This post is scheduled without client review.** The Scheduled column shows zero cards. Reproduced in both Content Creation and Manager Review.

**Suggested wording** — “Client approval is off for this post.”

[Screenshot](evidence/kanban-qa-approval-status.png)

### KANBAN-02 — Transition into review is logged as approved

**Account and fixture** — `RECURPOST_OWNER_EMAIL` (Account Owner), **QA video upload reproduction**. The activity entry is available on the existing card in **Manager Review**.

1. Open an unpublished card in Content Creation and click **Move to Manager Review**.
2. Open the card in Manager Review and inspect Activity & Comments.

**Expected** — The history records submission or movement into review and distinguishes it from an approval decision.

**Actual** — The activity entry reads **Approved. Moved to Manager Review.** The board labels the card **Pending review**, and the card still offers **Approve & Schedule**.

[Screenshot](evidence/kanban-qa-approval-status.png)

### KANBAN-03 — Queue view retains the Kanban URL

**Account** — `RECURPOST_PUBLISHER_EMAIL` (Publisher).

1. As Publisher, open the QA workspace and select Kanban from the dashboard view picker.
2. Use the same picker to switch to Queue.
3. Check the URL and navigate to that same URL in the current tab.

**Expected** — The URL reflects the selected view. A Kanban URL opens the board.

**Actual** — Queue is visible while the URL still ends in `/dashboard#kanban`. Navigating to the same URL leaves Queue visible. A full reload reopens the board and strips the hash.

[Publisher Queue screenshot](evidence/kanban-qa-publisher-queue-hash.png)

### KANBAN-04 — Request Changes names the stage in place of the card

**Account and starting state** — `RECURPOST_OWNER_EMAIL` (Account Owner). In **Kanban QA 2026-12-08**, open **QA video upload reproduction** under **Manager Review**. The same result was independently reproduced on **QA owner video** in the same stage.

1. Click **Request Changes** in the card footer.
2. Read the subtitle directly under the **Request Changes** heading. Click **Cancel** to close the dialog.

**Expected** — The subtitle identifies the selected card, for example, “Send ‘QA video upload reproduction’ back for revisions.”

**Actual** — Both cards show “Send ‘Manager Review’ back for revisions.” The quoted text is the source stage, and the dialog gives no card title to confirm which post will be sent back.

**Scope** — The request itself worked. Sending feedback moved the selected test card to Content Creation, displayed **Changes requested**, and kept the feedback in **Activity & Comments**. The fixture was then moved back to Manager Review.

[Request Changes screenshot](evidence/kanban-qa-request-changes.png)

### KANBAN-05 — Keyboard cannot open the Idea reference-media picker

**Account and starting state** — `RECURPOST_OWNER_EMAIL` (Account Owner). Open the Kanban board in **Kanban QA 2026-12-08** in Chrome. No file or existing card is needed.

1. Click **Add Idea**.
2. Press **Tab** until **Click to upload images or videos** under **Reference Media** has focus.
3. Press **Enter**, then **Space**.
4. As a comparison, click the same control with the mouse.

**Expected** — Enter or Space opens **Add Media**, just as a mouse click does.

**Actual** — Enter and Space leave focus on the upload control and keep the **New Idea** form open. Clicking opens **Add Media** immediately.

**Impact** — A keyboard-only user can reach the upload control but cannot open the picker from it.

[Keyboard focus screenshot](evidence/kanban-qa-keyboard-media.png)

### KANBAN-06 — Kanban shows other members’ posts with own-post visibility enabled

**Accounts and starting state** — Owner `RECURPOST_OWNER_EMAIL`, Writer `RECURPOST_WRITER_EMAIL`, and Contributor `RECURPOST_CONTRIBUTOR_EMAIL` in separate browser sessions in **Kanban QA 2026-12-08**. **QA video upload reproduction** is an owner-created post in Manager Review and is assigned to the owner. It is the control card for this check.

1. As Owner, open the workspace's **Members** settings and enable **Members see only their own posts**. Wait for **Your settings have been updated**. Reload the settings and confirm the switch is still on.
2. In each restricted account's Kanban session, reload the board.
3. Check **Manager Review** for **QA video upload reproduction**.

**Expected** — The owner-created, owner-assigned post is absent for the Writer and Contributor. The Members setting explicitly says “Writers and contributors see just what they created.”

**Actual** — Both roles still saw the owner’s post in **Manager Review** after reload. Both boards also displayed all seven test cards. The visibility setting was switched back off and its original state verified after reload.

**Scope** — Confirmed on test card visibility in this workspace. Editing, approval and comment access for these roles were outside this case.

[Writer board](evidence/kanban-qa-writer-visibility.png)

### KANBAN-07 — Saving a title from an older Idea dialog silently reverts another user’s saved description

**Accounts and starting state** — In **Kanban QA 2026-12-08**, sign in separately as `RECURPOST_OWNER_EMAIL` (Owner) and `RECURPOST_PUBLISHER_EMAIL` (Publisher). As Owner, create an Idea titled **QA owner cross-account edit** with description **QA base description**. Open the Idea in both sessions.

1. In the Owner session, change only the description to **QA owner saved a revised description** and click **Save changes**.
2. Reopen the Idea as Owner and confirm the revised description. Keep the Publisher's original dialog open throughout.
3. In the Publisher session, edit only the title to **QA owner cross-account edit - publisher saved** and click **Save changes**.
4. Reload the Owner board and reopen the renamed Idea.

**Expected** — The renamed Idea retains the saved description, or the Publisher receives a conflict message before an older value can overwrite it.

**Actual** — The Publisher's new title saved, but the description reverted to **QA base description**. The Publisher received no conflict warning. Repeated with roles reversed: the Publisher's saved description **QA Publisher revised this description** reverted to the same baseline after the Owner saved only a title change from an older dialog.

**Impact** — One teammate can silently lose another teammate's saved work while editing a different field. Reproduced in both save orders on the Ideas column.

[Owner view after the Publisher's save](evidence/kanban-qa-concurrent-edit.png)

## Additional multi-account cases

| Case | Accounts | Steps and assertion | Result |
| --- | --- | --- | --- |
| MA-01 — Add existing members | Owner, Writer, Contributor | From **Workspace → Members → Invite member**, add Abhinandan as Writer and Abhi Tiwari as Contributor. Confirm each is **Active** and can select **Kanban QA 2026-12-08** at sign-in. | **Pass.** Both opened the workspace and the dashboard showed their assigned roles. |
| MA-02 — Cross-account internal note | Owner → Publisher | On **QA video upload reproduction**, send `QA multi-account 01: please verify team note visibility.` with **Only team members can see this comment** checked. Open the post as Publisher. | **Pass.** Exact note, author **Abhinandan Tiwari**, and **Internal note** label appeared. [Evidence](evidence/kanban-qa-publisher-comment.png) |
| MA-03 — Publisher assignment | Owner → Publisher | Open **QA owner image and video**, set **Assigned to** to Steeve Roggers, and save. Reload and reopen it as Publisher. | **Pass.** Board showed **SR**; details showed **Steeve Roggers — Publisher (You)**. [Evidence](evidence/kanban-qa-publisher-assignee.png) |
| MA-04 — Writer and Contributor assignment | Owner → Writer and Contributor | Assign **QA owner PNG reference** to Abhinandan and **QA Contributor assignment** to Abhi Tiwari. Open each card from its assigned member’s session. | **Pass.** Both details displayed the saved assignee name. |
| MA-05 — Discard unsaved edits | Publisher | Create **QA Publisher cancel check** with **QA-Bug-Permission**, reopen it, type **QA Publisher unsaved sentinel**, then close without saving and reopen. | **Pass.** Board and reopened dialog kept the original title. [Evidence](evidence/kanban-qa-publisher-cancel.png) |
| MA-06 — Own-post visibility | Owner, Writer, Contributor | Turn on **Members see only their own posts** and reload both restricted boards. Check the owner-created post in **Manager Review**. | **Fail.** Both restricted roles saw the post. See **KANBAN-06**. |
| MA-07 — Calendar picker and board routing | Writer, Contributor | Open Calendar’s view picker, then compare it with the board view after loading the Kanban link and refreshing. | **Observed.** Neither picker listed Kanban. A full refresh on the Kanban link opened the board and removed the hash for both roles. A missing picker item alone does not establish the intended role policy. |
| MA-08 — Save edits on Owner-created cards | Publisher → Owner | As Publisher, save a title change on the Owner’s **QA owner cross-account edit** Idea. On the separate Owner-owned **QA Owner post editor verification** in Content Creation, click **Edit Post**, change the caption to **QA Publisher revised the owner post caption**, and save. Refresh both cards as Owner. | **Save behavior verified.** Title and caption persisted. The post stayed assigned to the Owner, and Activity & Comments showed **Steeve Roggers — Edited**. Whether this permission is intended depends on the Publisher role specification. [Post save evidence](evidence/kanban-qa-publisher-post-save.png) |
| MA-09 — Separate field edits from two sessions | Owner and Publisher | Open the same Idea in both sessions. Save a description in one session, then save only a title from the other session’s already-open dialog. Verify after reload and repeat with roles reversed. | **Fail.** The title persisted and the description reverted in both directions. See **KANBAN-07**. |

## Verified flows

- Owner created a dedicated workspace and added the existing Publisher.
- Owner opened an empty board with Ideas, Content Creation, Manager Review, client review, and Scheduled columns.
- PNG and MP4 reference attachments saved on separate ideas and remained available after reload. Selecting both file types in one attempt produced an explicit validation message.
- Owner converted an idea into an unpublished post, added a caption, and moved it into Manager Review. The caption, video, and stage persisted.
- Owner dragged a separate idea into Content Creation. The destination persisted after reload.
- Publisher opened the same workspace via the view-picker menu and saw the owner's cards, including the post in Manager Review.
- Publisher created and renamed an idea. The owner saw both the original and updated titles after reloading the board.
- Applying **Filters → Status → Changes requested** returned the matching card and hid the other cards.

Scheduling, external client approval, and actual publishing were outside the verified flows.
