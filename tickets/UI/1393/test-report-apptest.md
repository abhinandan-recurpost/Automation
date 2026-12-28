# #1393 · X Retweet and Un-Retweet

**Environment** — Apptest
**Date** — 18 and 21 December 2026 (Apptest UI dates)
**Source** — Superworks PMS #1393

## Requirements

Retweet and undo an existing X post from RecurPost. The feature applies to fetched posts published directly on X and posts originally published via RecurPost. Each successful paid X operation should check and debit the relevant X Wallet. The ticket estimates $0.015 per retweet, $0.010 per undo and $0.005 per fetched post. Use the currently displayed wallet charges for execution evidence.

## Test execution

Use already-fetched reports and QA accounts. Use fresh authenticated browser contexts for independent permission scenarios. The QA workspace must use the same connected X profile so the retweet state and wallet ownership can be compared across workspaces.

### X-RT-01 — Locate fetched tweets

**Steps**
1. Sign in as the QA owner, open Reports and select the connected X profile.
2. Open the existing post report and find fetched tweets.
3. Inspect the available actions and record the original tweet identifiers or dates.

**Expected result** — Existing fetched tweets are visible with Retweet or Undo Retweet actions matching their state.

**Actual result** — PASS (21 Dec build). Two previously fetched QA tweets appeared with “Repost this post” on both. The original tweets could be distinguished by date and link.

### X-RT-02 — Retweet an existing tweet

**Steps**
1. Find an unretweeted fetched tweet.
2. Record the X Wallet balance and select Retweet.
3. Confirm the action if requested. Observe the result, state and wallet balance.

**Expected result** — Retweet succeeds once, the action changes to Undo Retweet and the wallet is debited once at the applicable rate.

**Actual result** — PASS. Owner reposted the 15 Dec tweet. Confirmation quoted $0.018, HTTP 200 was returned, the card showed Reposted and the wallet ledger recorded exactly one $0.018 debit, from $12.69 to $12.672.

### X-RT-03 — Persist retweet state after reload

**Steps**
1. Reload the report following a successful retweet.
2. Locate the same tweet again.

**Expected result** — Undo Retweet remains available and reloading incurs no further retweet debit.

**Actual result** — PASS. Reload retained the repost state and activity showed one action with a $12.672 balance.

### X-RT-04 — Undo retweet

**Steps**
1. Select Undo Retweet on the tweet from X-RT-02.
2. Confirm if required, reload and compare the wallet.

**Expected result** — Original retweet state is restored. The wallet records only one applicable undo charge.

**Actual result** — PASS for mouse-driven flow. Undo succeeded with HTTP 200. Ledger recorded one $0.012 debit from $12.672 to $12.66. The original repost payment was not refunded. See the accessibility issue below.

### X-RT-05 — Another tweet and origin coverage

**Steps**
1. Identify a different original tweet, and establish whether it was published via RecurPost or directly on X.
2. Repeat Retweet and Undo Retweet for both origins as available.

**Expected result** — Both original publication methods support the actions without changing the original tweet.

**Actual result** — Partial. Owner completed repost and undo for both available fetched QA tweets. The publication origin of a directly published-on-X fixture is not independently established.

### X-RT-06 — Same X profile in a second workspace

**Steps**
1. Create a dedicated QA workspace.
2. Add the existing X profile from the owner's workspace.
3. Open its reports and compare available tweets and retweet state.

**Expected result** — The same connected profile appears in the QA workspace and fetched posts are accessible according to the workspace's permissions.

**Actual result** — PASS. Created QA 1393 X Retweet Dec18 and assigned the existing X profile. Owner and report-authorized members could see the shared X report.

### X-RT-07 — Owner permission

**Steps**
1. As owner, open the QA workspace's X report.
2. Retweet and undo a selected tweet. Check wallet ownership and state in both workspaces.

**Expected result** — Owner can perform both actions. State is consistent for the same X profile and wallet charges apply to the correct owner.

**Actual result** — FAIL for cross-workspace state. Owner could repost and undo in both workspaces with the same wallet debits. An active repost made in the QA workspace remained un-reposted in My Workspace on the same profile and tweet. See the defect below.

### X-RT-08 — Member with retweet permissions

**Steps**
1. Invite an approved QA member and assign the relevant Reports and publishing privileges.
2. Sign in as that member in a fresh context and open the QA workspace.
3. Retweet and undo a tweet.

**Expected result** — Authorized member can perform the operation and wallet accounting uses the correct workspace owner.

**Actual result** — FAIL against the planned permission expectation. Publisher signed in separately and could view the two fetched tweets, but neither card offered a Repost, Undo, Copy link or activity button. Owner in the same workspace could perform the operation. Confirm whether the paid feature is deliberately owner-only. Publisher debit remains unverified.

### X-RT-09 — Read-only member

**Steps**
1. Invite or use a QA member with report access and no publishing permission.
2. In a fresh context open the X report and try to locate Retweet and Undo Retweet.

**Expected result** — Report data is accessible within the assigned scope. Paid write actions are unavailable or refused without wallet debit.

**Actual result** — PASS. With the custom Report Only role (Reports ON, Publish OFF), both fetched cards were visible with no action buttons. No paid operation was initiated.

### X-RT-10 — Member without report or profile access

**Steps**
1. Assign a QA member a role that excludes reports or the X profile.
2. Sign in separately and attempt to access the relevant report.

**Expected result** — Unauthorized report content and actions remain inaccessible. No X operation or debit occurs.

**Actual result** — PASS. Writer had no Reports menu in both runs. On 18 Dec, normal direct navigation to the known report and all-post report routes redirected to Dashboard. No action or debit was initiated.

### X-RT-11 — Wallet insufficient balance

**Steps**
1. Use an isolated QA account or a controlled wallet fixture with insufficient credit.
2. Attempt Retweet and Undo Retweet separately.

**Expected result** — Clear insufficient balance error, unchanged retweet state and no debit or X API call.

**Actual result** — BLOCKED. The connected profile's owner wallet contained adequate credit. An isolated insufficient-balance fixture or controlled QA stub is needed.

### X-RT-12 — Fetch/import and paid operation accounting

**Steps**
1. Inspect existing fetched-report records and their origins and ledger entries.
2. Where authorized and required, fetch a small known batch and compare counts and charges.
3. Confirm duplicates are handled and original tweets are preserved.

**Expected result** — All supported origins are fetched, repeated imports do not produce duplicate reported records, and accounting reflects the actual paid operations.

**Actual result** — Partial. Used existing fetched reports as requested. A new paid fetch, source-origin comparison and duplicate import accounting remain unverified.

### X-RT-13 — Failed retweet or undo

**Steps**
1. Use a controlled QA failure such as revoked test access or an X API stub.
2. Attempt the action and inspect the response, report state and wallet.

**Expected result** — The error clearly communicates the failure. State remains accurate and the wallet is not incorrectly debited.

**Actual result** — BLOCKED. A controlled provider failure fixture or integration stub is unavailable in the tested account.

## Identities and evidence

- Owner — `abhinandan@recurrpost.com`
- Publisher — `abhinandan+steeve@recurrpost.com`
- Writer — `abhinandan+abhi@recurrpost.com`
- Editor and later custom Report Only — `abhinandan+00@recurrpost.com`
- X profile — `@em_trats_orp` (Abhinandan Tiwari)
- Workspaces — My Workspace and QA 1393 X Retweet Dec18. The latter was created with one existing X profile and three active teammates.

## Execution notes

On 18 December the fetched tweets were visible, but the Repost/Undo controls were absent on the report cards (including Show all posts) and X-filtered History. On the 21 December build, Recent Posts contained Repost, Copy link and activity controls. The owner performed a successful round trip.

### Owner round trip and wallet

- Tweet — “QA - schedule post chronological order - post 3”, 15 December, 10:30 PM, [original X post](https://twitter.com/em_trats_orp/status/2132966449794756847).
- Repost confirmation showed $0.018, $12.69 before and $12.672 after. Selecting Yes, repost returned HTTP 200 and displayed “Reposted as @em_trats_orp.” [Confirmation](evidence/apptest-repost-confirm.png) · [Reposted card](evidence/apptest-reposted.png)
- Reload preserved “Reposted. Undo repost.” The activity dialog showed one $0.018 charge and $12.672 wallet balance. [Activity](evidence/apptest-repost-activity.png)
- Undo confirmation showed $0.012, $12.672 before and $12.66 after. Selecting Yes, undo repost returned HTTP 200. The card returned to its un-reposted state. Activity showed two actions and $0.03 total spent with a $12.66 wallet balance. [Undo confirmation](evidence/apptest-undo-confirm.png)
- Account settings → X settings → X Wallet ledger independently showed the two debit rows, with the expected actor, tweet text, amounts and balances.
- The successful actions and prices were verified through RecurPost's UI and activity log. Independent X-side visibility remains unverified.

### Accessibility issue — Undo link exposed inside a disabled row

**Steps**
1. Repost a fetched QA tweet with the connected owner profile.
2. Click “Reposted. Undo repost” on the card.
3. Inspect the Undo link inside the repost profile selection modal.

**Expected result** — The active Undo action is enabled and exposed to assistive technologies.

**Actual result** — The Undo link sits inside an ancestor with `aria-disabled="true"`, so Playwright identifies it as disabled and its ordinary semantic click times out. A mouse click on the visible link opened the undo confirmation, and undo then succeeded. This is an accessibility state discrepancy, not a failure of the mouse-driven undo flow.

### Bug — Repost state is inconsistent across workspaces sharing the same X profile

**Steps**
1. Sign in as owner and open QA 1393 X Retweet Dec18 → Reports → Abhinandan Tiwari X profile.
2. Repost the 16 December tweet, “QA - on-off schedule post chronological order - post 1”. Verify the Reposted state.
3. Switch to My Workspace and open Reports for the same X profile and tweet.
4. Switch back to the QA workspace and compare the action.

**Expected result** — The same X profile and tweet display the same current repost state across workspaces. An existing repost should offer Undo.

**Actual result** — The QA workspace shows “Reposted as @em_trats_orp” and “Reposted. Undo repost.” My Workspace shows “Repost this post” simultaneously for the same tweet. Switching back retains Reposted. A duplicate repost was not submitted. [Default workspace card](evidence/apptest-default-workspace-state.png) · [Shared workspace card](evidence/apptest-shared-workspace-state.png)

The QA workspace repost debited $0.018, taking the owner wallet from $12.66 to $12.642. The cleanup undo debited $0.012, ending at $12.63. Its activity showed two actions and total spend $0.03. Both QA reposts from the 21 December run were undone through RecurPost.

### Permission finding — Publisher has no repost controls

**Steps**
1. Open the QA workspace as the approved Publisher with Reports and Publish permissions.
2. Open Reports → Abhinandan Tiwari X profile.
3. Inspect the fetched tweet cards. Compare as owner in the same workspace.

**Expected result** — A member with the relevant permission can repost and undo, with applicable charges charged to the owning wallet.

**Actual result** — Publisher sees both tweets and metrics, without repost action controls. Owner sees the actions and can publish. The ticket does not specify member-level authorization for wallet-funded actions, so developer/product clarification is needed on the intended permission rule.

### X-RT-14 — Cancel a repost confirmation

**Steps**
1. Open the Repost action for the 16 December tweet in the QA workspace after undo.
2. Check the quoted cost and current balance. Close the confirmation without submitting.
3. Reopen the post activity.

**Expected result** — The action is canceled, with unchanged repost state, activity count and wallet balance.

**Actual result** — PASS. Activity remained at two historical actions, cumulative spend $0.03, and X Wallet $12.63. No new repost or debit appeared.

### Workspace and permission baseline, 18 December

- Created QA 1393 X Retweet Dec18 and assigned the connected X profile (one profile, four members including owner).
- Publisher and Editor could access the same four fetched tweets. Writer had no Reports menu, and both report and all-post report routes redirected to the dashboard when opened in that member's session.
- Observed permission settings for Publisher and Editor included Reports and Publish. The Writer's Reports permission was off. Created the custom QA 1393 Report Only role with Reports enabled and Publish disabled, then assigned it to the +00 account in the QA workspace. A fresh login opened the same report. [Role assignment](evidence/apptest-report-only-role.png)
