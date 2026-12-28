# #104 · Apptest dispatch verification

**Run date** — 22 December 2026 IST  
**Workspace** — QA 104 Pause Dispatch Dec22  
**Library** — QA 104 Pause Dispatch Library  
**Owner** — `abhinandan@recurrpost.com`

## Fixture setup

Assigned all 14 profiles offered by the workspace wizard. Social Profiles showed 13 Connected and `@steffen__here` (Threads) Expired before any connection changes. Assigned Facebook Profile and Page, two X profiles, LinkedIn Profile and Company, Instagram Personal and Business, Pinterest, TikTok, two YouTube channels, Threads and Bluesky.

## Already-scheduled One-off and queue pause

**Steps** — Selected only `mbapu.bsky.social` and scheduled “QA #104 one-off queue pause test” for 10:36 AM. The composer confirmed the schedule. Paused Queue at around 10:29 AM and set automatic resume for 10:43 AM. Opened History for 22 December and recorded an empty baseline.

**Expected result** — No attempt to post while paused and no Failed History row for the test post.

**Actual result** — **FAIL.** At 10:37:02 AM, while automatic resume was still set for 10:43 AM, History for 22 December contained one entry marked Failed. Its profile details said, “Your queue was paused at the time of posting this update.” The corresponding history baseline was empty. This reproduces incorrect Failed classification. Server-side dispatch logs are unavailable, so an outbound provider request is unverified. [Paused queue](evidence/apptest-paused-before-due.png) · [History baseline](evidence/apptest-history-before-due.png) · [Failed row](evidence/apptest-oneoff-paused-failed.png) · [Failure reason](evidence/apptest-queue-pause-failure-reason.png)

## Queue pause scope

**Steps** — Paused Queue from the new QA workspace. In a fresh browser context, logged in as the same owner and selected default My Workspace.

**Expected result** — Record the scope before proceeding with any other pause or disconnect.

**Actual result** — My Workspace also displayed the paused banner with the same 10:43 AM automatic resume. Workspace assignment did not isolate the queue pause.

## Library setup and initial observation

**Steps** — Created one Tuesday 10:36 AM slot for `mbapu.bsky.social`. Added “QA #104 library queue pause test” to the dedicated Library, then checked Queue.

**Expected result** — An already-assigned occurrence is required for a due-time comparison.

**Actual result** — Library source saved. Queue first displayed 29 December and later projections as “To be scheduled.” A 22 December scheduled occurrence was not established. This setup alone does not verify suppression of an already-scheduled Library post.

## Already-scheduled One-off and profile pause

**Steps** — Resumed Queue and confirmed it was active. With `mbapu.bsky.social` connected, scheduled “QA #104 one-off profile pause test” for 10:43 AM. Paused only that profile at 10:38:39 AM. Opened the 22 December History at 10:43:30 AM and inspected the new row.

**Expected result** — No provider publish attempt and no Failed entry for the paused profile.

**Actual result** — **FAIL.** The post was marked Failed. Social profile details stated, “Social account was paused before the update was shared.” Both #104 QA rows were now in Failed History. No matching #104 post was visible in the recent Bluesky feed. An outbound provider attempt is unverified without dispatch logs. [Profile paused](evidence/apptest-profile-paused.png) · [Failed row](evidence/apptest-profile-pause-failed.png) · [Failure reason](evidence/apptest-profile-pause-failure-reason.png)

## Workspace removal and expired profile

**Steps** — After resuming the paused profile, checked the workspace-level removal action. A separate video One-off fixture had confirmed 10:55 AM schedules for the other 12 connected profiles. Opened **Remove from workspace** for Steffen John in the new workspace and inspected the impact statement before confirming.

**Expected result** — A disconnect fixture for this ticket must make the destination ineligible to publish while preserving the scheduled occurrence at the start of the test.

**Actual result** — **Blocked for disconnect dispatch.** The confirmation explicitly said the profile remains connected, its existing scheduled posts stay and still publish, and the profile and posts disappear from this workspace's view. The removal was not confirmed. Canceled the 12-profile QA schedule before due time and verified after reload that it was no longer in Queue. No profile was removed. The pre-existing expired Threads profile was inactive in the composer, so it did not provide a connected-to-disconnected transition. [Workspace removal confirmation](evidence/apptest-remove-workspace-warning.png) · [Scheduled QA fixture before cleanup](evidence/apptest-workspace-removal-scheduled-fixture.png)

## Cleanup and coverage

Queue and Bluesky profile were resumed. The temporary recurring slot was removed and the dedicated Library source remains without a slot. The QA workspace retains its original 14 assigned profiles. Due-time verification covered the two Bluesky One-off pause scenarios. The other profile targets, an already-assigned Library occurrence and provider-level reconnect-required dispatch remain unverified.

## Anuj's QA guide review and retest prerequisite

Reviewed the [QA guide shared by Anuj Shukla in Slack](https://prostartme.slack.com/archives/D0CF9BXSSV7/p1797916694790289) using the Steeve Chrome profile. The guide says the change is behind a feature flag that is OFF by default. The earlier Failed classifications match the documented legacy behavior while the flag is OFF. The feature flag state in the earlier run was not verified, so those results cannot establish a regression in the enabled feature.

For the enabled build, the guide clarifies that waiting Library occurrences are withdrawn on profile, Queue or Library pause. Affected items are shown as Unpublished in History with a reason. One-off items stay queued until due. Reconnect-required profiles retain waiting occurrences but cannot receive new Library schedules. Resume or reconnect should refill eligible slots in order within approximately 3–4 minutes. Unpublished items should be excluded from failed-only History, failure notifications, the success report's failure count and plan post limits. Further cases include Library pause with and without deletion selected, subscription-driven pause, edited-post notification and one-time Library order recovery.

Opened the existing QA workspace and Library in the requested Steeve Chrome profile (Google account verified as `steeveroggers540@gmail.com`). Retest setup requires confirmation that the feature is ON in Apptest. The existing library contains one QA post and no slots. The guide specifies five numbered posts and slots for two active profiles today and tomorrow. System pause and forced reconnect require suitable developer-owned fixtures. No new QA posting was submitted during the guide-review session.

## Retest after branch update — 22 December 2026, 12:35–12:40 PM IST

Environment: Apptest, QA 104 Pause Dispatch Dec22, owner abhinandan@recurrpost.com, Steeve Chrome profile. The user requested resuming after the branch change. The precise deployed commit and whether the flag remained enabled on the new branch were not independently available.

### QA104-R1 – Pause a connected social profile with a waiting library occurrence
- Steps: Confirmed actual 3:00 PM QA library occurrences `8342152` (Steffen Fitnes Facebook Page) and `8342153` (Steeve Roggers LinkedIn Profile). LinkedIn was Connected. Opened its options, chose Pause, and confirmed. Waited over 40 seconds, then reloaded the page.
- Expected: The profile changes to Paused and its waiting library occurrence is withdrawn and recorded as Unpublished / Account paused.
- Actual: **FAIL – pause action did not complete.** The confirmation button remained disabled with a loading spinner. After reload the LinkedIn profile was still Connected. Withdrawal could not be evaluated for this attempt.

### QA104-R2 – Pause a library while retaining queued posts option
- Steps: Opened QA 104 Pause Dispatch Library, selected Library actions > Pause library, and selected “No, I'll unpause soon.” The dialog reported two queued posts. The library visibly changed to Paused. Opened Calendar > Queue.
- Expected: Both waiting occurrences should be withdrawn and shown as Unpublished / Library paused per Anuj's enabled-feature guide, irrespective of the deletion choice.
- Actual: **FAIL.** Both remained real scheduled 3:00 PM occurrences, with the same IDs `8342152` and `8342153` and text `QA #104 flag-on Post 1`. Future projections disappeared. The dialog still communicated that already-queued posts would go out unless deleted.

### Existing noon history observation
The 12:00 PM LinkedIn occurrence `8342151` appeared Published. Facebook occurrence `8342150` appeared Failed; its social profile detail read “Your account requires reconnection. Please visit the Social Profiles page to reconnect it.” Facebook was Expired when the resumed session began. The noon occurrence predates the resumed session, so its build and flag at dispatch are unverified. It is useful historical evidence but does not conclusively establish an updated-branch due-time regression.

The failed-only History toggle was also verified. It included the noon Facebook reconnect-required failure and both previous Bluesky pause failures.

### QA104-R1 follow-up retry
A second LinkedIn pause request completed successfully around 12:42 PM IST. The profile visibly became Paused and offered Resume. Queue still showed both actual 3 PM rows after a fresh page reload, including the paused LinkedIn occurrence `8342153`. **FAIL – queued library occurrence not withdrawn.** LinkedIn was resumed immediately afterward; its Connected status was verified.

The QA library remains paused. The two actual 3 PM QA occurrences remain queued until canceled or dispatched. No unrelated schedules were changed. Global queue pause was deferred because a separate non-QA scheduled post was due at 1 PM and the first profile pause had hung. Cleanup confirmation for the two QA occurrences was requested.

## Screen recordings

Reproduced both pause failures again on Apptest using the dedicated QA account and a fresh Playwright browser session. The recordings show the existing 3 PM scheduled post(s), the pause confirmation, the expected result, and the actual Queue state. Both are 1440×900 H.264 MP4s with labelled steps and visible action highlights.

- [Social profile pause – LinkedIn (53 seconds)](evidence/104-profile-pause-repro.mp4) — the scheduled LinkedIn occurrence remained after pause and reload. The profile was resumed after recording.
- [Library pause (41 seconds)](evidence/104-library-pause-repro.mp4) — both Facebook and LinkedIn scheduled occurrences remained after pausing the QA library with the non-deletion option.

The QA library is paused and its two existing 3 PM occurrences remained scheduled at the end of the recording. No unrelated scheduled posts were changed.

## Follow-up verification requested by QA — 22 December 2026, approximately 1 PM IST

### Social profile identity match
- The Queue occurrence `8342153` at 3 PM (`QA #104 flag-on Post 1`) displayed Steeve Roggers [Profile] in Social profile details. The rendered row had class `removesmpa-49337-8342153` and the Post Now control carried `smpaid=49337` (the control was inspected only).
- Manage Social Profiles showed Steeve Roggers [Profile] with profile ID `49337` and pause control `sm_pause_resume_49337`. The other connected LinkedIn account was dl91 [Company], profile ID `49243`.
- **Confirmed:** the recorded profile-pause regression affected the same exact LinkedIn destination as the scheduled occurrence.

### Library pause — Yes, delete posts
- Steps: Confirmed the same two existing 3 PM QA occurrences, resumed the QA library, opened Pause library, verified the confirmation dialog explicitly listed two queued posts, then selected **Yes, delete posts** as requested. Reopened Queue and refreshed. Opened History with the date range through 22 December and failed-only filtering off. Reopened the QA library.
- Expected: both waiting QA occurrences are removed from Queue. Per the enabled-feature guide, withdrawals should also appear as Unpublished / Library paused in History.
- Actual: **PASS for removal.** Both occurrence IDs `8342152` and `8342153` were absent from the refreshed Queue. The library was Paused and still contained all six source posts, including the original `QA #104 flag-on Post 1`. No corresponding 3 PM Unpublished rows were visible in History. The artifact's History requirement remains unmet in this check.
- The earlier **No, I'll unpause soon** result matches the explicit current dialog wording that already queued posts will still go out. The apparent contradiction with the artifact's specified behavior needs product/developer clarification before treating this option's retention as an independent confirmed bug. The profile-pause occurrence identity and persistence are still confirmed.
- Evidence: [confirmation](evidence/apptest-library-pause-delete-confirmation.png), [Queue after removal](evidence/apptest-library-pause-delete-queue.png), [History after removal](evidence/apptest-library-pause-delete-history.png).
- Cleanup: both old QA occurrences were removed using the user's requested option; six library source posts remain intact, the QA library is paused, and no unrelated schedules were changed.

## Computer Use retest — 22 December 2026, approximately 3:14–3:22 PM IST

Environment: Apptest, Steeve Chrome, `abhinandan@recurrpost.com`. Checked My Workspace and QA 104 Pause Dispatch Dec22. The following observations are from the live UI.

| Scenario | Actual result |
| --- | --- |
| Already-scheduled One-off after profile pause | **PASS.** The existing QA occurrence `8342239` for Steffen John [Profile], 3:10 PM IST, appeared in History as **Unpublished**. Social profile details reported **Unpublished: Account paused**. The occurrence disappeared when **See Only Failed Posts** was enabled while other Failed rows remained. The pause that produced this existing row was not performed in this session. |
| Profile pause from the QA workspace | **PASS for propagation.** Paused Steffen John from QA 104 Pause Dispatch Dec22 using profile control `49336`. My Workspace showed the same profile as Paused and exposed its Resume action with the same profile ID. Resumed from My Workspace and confirmed Connected there. No already-scheduled Library occurrence for this profile was established at the time of this action. |
| Remove from workspace | **Confirmation inspected.** It states that the profile stays connected in other workspaces, its scheduled posts stay and still publish, and both the profile and its posts disappear from the selected workspace view. Removal and due-time dispatch were not executed. |
| Remove profile from account | **Confirmation inspected.** It states that the profile is disconnected from the whole account in every workspace and content scheduled for it is deleted. The selected profile showed zero scheduled posts at that point. No account-level deletion was submitted. |
| Queue pause | **Pending.** Queue displayed unrelated actual scheduled rows across workspace views, including LinkedIn Library occurrence `8342238` from `bsky posting`. Requested a decision about pausing the shared account queue. No global pause was applied. |
| Library and posting-format matrix | **Incomplete.** Added one Tuesday 6:00 PM IST slot for Steffen John to the dedicated Library and resumed it. The library now has nine configured slots. A refresh before the refill window showed no new actual 6 PM QA occurrence. Immediate withdrawal and resume/refill for this fixture remain unverified. The dedicated library was last verified active. |

At the 3:30 PM One-off draft's **Save & continue** action, Computer Use stopped capturing the browser window. Window rediscovery and a fresh capture failed with `could not capture accessibility state for browser window 13108150`. No final schedule confirmation was observed, and the Queue could not be rechecked. The user was notified about the unverified One-off and the exact test caption. Temporary 6:00 PM slot and restoration of the QA library's prior paused state remain pending.
