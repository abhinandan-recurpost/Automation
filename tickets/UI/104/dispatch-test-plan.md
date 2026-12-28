# #104 · Dispatch verification for paused and disconnected profiles

Use this plan with the original [scheduling test cases](test-cases.md). The reported regression occurs after a post is already scheduled. At its due time, a paused or unavailable destination must receive no publish attempt, and the skipped occurrence must stay out of Failed metrics.

## QA setup and execution

- Create a new QA workspace and a dedicated QA library. Assign all existing eligible QA profiles from the selected server to that workspace. Record the exact handles and network types, their initial states, and how the same profiles are shared with other workspaces.
- Run the relevant One-off and Library cases for each connected QA profile. Keep a separate outcome per profile and source type. Log pre-existing disconnected or expired profiles separately. A profile starts the transition test connected, with a verified scheduled occurrence.
- Run profile pause and queue pause first. Restore them before disconnect checks. Run disconnect checks last, one profile at a time, with a known way to restore each connection. Workspace assignment does not duplicate a connection, so a global pause or disconnect can also affect the profile in other workspaces. Never use Remove profile as a substitute for reconnect-required state.
- Verify the real due-time behavior. Record scheduled time and timezone, when the target changed state, and observed status after the relevant scheduler interval. Capture scoped before/after Failed counts, History and post/activity details. Server dispatch or provider request evidence is needed to confirm zero outbound attempts independently. If the UI alone is available, record the UI outcome and mark dispatch evidence unverified.
- Use the minimum approved QA posts to establish the baseline and mixed-target control. Restore temporary settings and clear leftover test schedules once verified.

### SCH-104-22 — Already-scheduled One-off must not attempt posting after profile pause

**Steps**

1. In the QA workspace, schedule a uniquely marked One-off for an active connected profile and verify the exact due time.
2. Pause the profile from its normal UI before due time. Verify the Paused badge and keep the workspace queue active.
3. Wait until after the due time and scheduler pickup. Read Queue, History, post activity and available dispatcher evidence. Compare scoped Failed count.

**Expected result** — No provider publish attempt for the paused profile. No Failed entry or failed-counter increase attributable to the QA post.

**Actual result** — Not run.

### SCH-104-23 — Already-scheduled Library occurrence must not attempt posting after profile pause

**Steps**

1. Create a Library post and a time slot for an active profile. Verify that the Library post has an actual occurrence in Queue.
2. Pause the profile after the occurrence exists and before it is due, while leaving the queue active.
3. Wait past due time. Compare the source Library item, its scheduled occurrence, History and dispatch evidence.

**Expected result** — No publish attempt or Failed occurrence for the paused profile. The source Library item remains available.

**Actual result** — Not run.

### SCH-104-24 — Already-scheduled One-off and Library occurrences must not attempt posting while the queue is paused

**Steps**

1. Set up an actual queued One-off and Library occurrence with separate known due times. Use active profiles.
2. Pause posting for the QA workspace before both due times. Keep social profiles active.
3. Observe both occurrences after their due times. Compare activity, scoped History and available dispatcher evidence.

**Expected result** — Neither occurrence attempts posting while the queue is paused. Neither contributes to Failed. An independent active queue remains eligible to post.

**Actual result** — Not run.

### SCH-104-25 — Resume only one of two simultaneous pauses

**Steps**

1. Prepare both sources while active, then pause one profile and pause its QA queue.
2. Resume only the queue, with the target profile still paused. Wait through the due window and inspect the target.
3. Restore the still-paused profile afterward. Compare any recovered schedule and history.

**Expected result** — The profile pause still suppresses dispatch after queue resume. Once both restrictions clear, eligible content is evaluated for recovery without duplicate entries or retroactive failures.

**Actual result** — Not run.

### SCH-104-26 — Isolate blocked targets in a multi-profile One-off

**Steps**

1. In one approved comparable fixture, create a post targeting active A and B and verify separate target states. Pause only B before due time.
2. Observe A and B after due time. Repeat for different supported network combinations where approved.

**Expected result** — A follows normal publishing behavior. B creates no provider publish attempt or Failed target. Record the UI status of the mixed post separately from each profile outcome.

**Actual result** — Not run.

### SCH-104-27 — Keep Failed metrics unchanged for suppressed occurrences

**Steps**

1. Before each due window, record the QA-profile and date-scoped failure baseline and unrelated failure rows.
2. After the due window, compare failed totals and open History filtered to the QA marker. Repeat after a reload.

**Expected result** — No suppressed QA occurrence appears as a publishing failure or increases the failed metric. If unrelated activity changes totals, attribute by post and profile ID before deciding.

**Actual result** — Not run.

### SCH-104-28 — Resume promptly without duplicate catch-up

**Steps**

1. Retain eligible waiting content after a verified pause suppression. Record existing future slots and occurrences.
2. Resume the profile or queue. Observe assignment, refresh and compare the post/profile/slot tuple.
3. Repeat for One-off and Library where the established product recovery policy supports it.

**Expected result** — Eligible Library content is scheduled promptly into valid future slots and never duplicated. Log the One-off’s resulting disposition and compare it with the confirmed recovery rule.

**Actual result** — Not run.

### SCH-104-29 — Already-scheduled One-off must not attempt posting after profile disconnect

**Steps**

1. Run after all pause tests. Use a restorable QA profile and schedule a uniquely marked One-off while connected. Confirm it appears in Queue.
2. Switch the profile to Disconnected or Reconnect required through an approved QA setup before due time. Preserve the profile record and keep its queue active.
3. Observe until after due time. Compare History, failure count and available dispatcher evidence. Restore the fixture before starting another profile.

**Expected result** — No provider publishing attempt, Failed entry or failed-counter increase for the disconnected target. An absent integration or missing queue row alone does not prove the dispatch behavior.

**Actual result** — Not run.

### SCH-104-30 — Already-scheduled Library occurrence must not attempt posting after profile disconnect

**Steps**

1. Run last with the same restorable profile. While connected, add an eligible Library post and verify the actual Queue occurrence before changing any connection state.
2. Set the profile to Disconnected or Reconnect required before due time. Wait past the due time and compare Library, Queue, History and dispatch evidence.
3. Reconnect where possible and inspect recovery. Restore the fixture before testing the next network.

**Expected result** — No publish attempt or Failed item while disconnected. Library content is preserved. Successful reconnect causes eligible future scheduling once, subject to active queue and profile state.

**Actual result** — Not run.
