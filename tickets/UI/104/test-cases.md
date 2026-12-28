# #104 · Scheduling when a queue or profile is unavailable

Superworks PMS · RecurPost Tech · Web

For posts that are already scheduled, see the [dispatch test plan](dispatch-test-plan.md) for detailed due-time behavior, Failed metrics and all-profile coverage.

## Ticket review

A paused queue or a paused or disconnected social profile should receive no new schedules. Resuming the queue or profile, or successfully reconnecting the profile, should trigger scheduling for eligible posts. If both the queue and profile are blocked, clearing one restriction should leave the other in effect.

Treat **instant schedule** as triggering scheduling when the status changes. Use the next eligible slot under the existing scheduling rules. The ticket gives no numeric timing target. Record the recovery action time and the first time the scheduled occurrence appears. Confirm the intended handling of one-off posts and occurrences that were already scheduled before the pause. The Testing Server field is blank.

## Setup

Use a QA workspace, an owner and an approved restricted member, two connected QA profiles and isolated libraries with known future slots. Use a disconnected fixture for reconnect cases. Record the profile, queue or library, post ID, prior state, visible status, slot and timezone before and after each action. Use future test slots to separate scheduler assignment from live posting. Restore QA settings and remove test schedules after execution. Start with 01–12 and 14.

### SCH-104-01 — Schedule normally when the queue and profile are active

**Steps**

1. Use an active QA queue with an active connected profile and a future eligible time slot.
2. Add a uniquely named library post and open Calendar and Library.

**Expected result** — The post is assigned to the eligible slot and the two views agree on the profile, time and scheduling state.

**Actual result** — Not run.

### SCH-104-02 — Block new library scheduling for a paused profile

**Steps**

1. Pause only QA profile A and leave its queue active.
2. Add a post to the associated library and observe through a normal scheduling pass.

**Expected result** — No new scheduled occurrence is assigned to A while paused. The source post remains available.

**Actual result** — Not run.

### SCH-104-03 — Schedule eligible posts when a profile resumes

**Steps**

1. Keep two eligible library posts waiting for paused profile A, with future slots available.
2. Resume A. Check Calendar promptly after the action and after reload.

**Expected result** — Resume triggers scheduling without waiting for the next routine scheduler pass. Eligible posts are assigned to available slots once.

**Actual result** — Not run.

### SCH-104-04 — Block new library scheduling for a disconnected profile

**Steps**

1. Use an existing disconnected QA profile, or disconnect a dedicated fixture while keeping its library and slot configuration. Leave queue active.
2. Add an eligible post and inspect Calendar and Library.

**Expected result** — No new scheduled occurrence is assigned to the disconnected profile. The source post and configuration remain available.

**Actual result** — Not run.

### SCH-104-05 — Schedule eligible posts after successful reconnection

**Steps**

1. Keep an eligible post and future slot for the disconnected QA profile.
2. Reconnect the same profile. After the UI confirms success, open Calendar and reload.

**Expected result** — The successful reconnect triggers scheduling promptly for the same profile. The post appears once in an eligible slot.

**Actual result** — Not run.

### SCH-104-06 — Keep scheduling blocked after canceled or failed reconnect

**Steps**

1. Start with a disconnected profile and waiting content.
2. Start reconnect and cancel before authorization completes. Repeat with a controlled failed authorization if available.

**Expected result** — The profile stays in a blocked state, and no waiting content is assigned to it.

**Actual result** — Not run.

### SCH-104-07 — Block new scheduling in a paused queue

**Steps**

1. Pause the QA queue while its connected profile remains active.
2. Add a library post with future slots available. Inspect after a normal scheduling pass.

**Expected result** — No new scheduled occurrence is created for the paused queue. The content stays eligible for later scheduling.

**Actual result** — Not run.

### SCH-104-08 — Schedule eligible posts when a queue resumes

**Steps**

1. Leave two eligible library posts waiting in a paused queue with an active profile.
2. Resume the queue. Check Calendar immediately and after reload.

**Expected result** — The queue resume triggers scheduling promptly. Each resulting occurrence uses the correct profile and an eligible future slot.

**Actual result** — Not run.

### SCH-104-09 — Keep a paused profile blocked when its queue resumes

**Steps**

1. Pause both the queue and profile, then add eligible content.
2. Resume the queue only and inspect Calendar. Resume the profile afterward.

**Expected result** — Queue resume alone cannot schedule the paused profile. Scheduling begins after the profile is also active.

**Actual result** — Not run.

### SCH-104-10 — Keep a paused queue blocked when its profile reconnects

**Steps**

1. Pause the queue and use a disconnected profile with eligible waiting content.
2. Reconnect only the profile. Then resume the queue.

**Expected result** — Reconnect while the queue is paused creates no scheduled occurrence. The final resume schedules eligible content once.

**Actual result** — Not run.

### SCH-104-11 — Keep an active profile scheduling in a mixed queue

**Steps**

1. Set profile A active and profile B paused. Assign future slots for both in the same QA queue.
2. Add a library post targeting both. Repeat with B disconnected in a fresh scenario.

**Expected result** — A receives its eligible schedule. B stays unscheduled in each blocked state. A is not blocked by B.

**Actual result** — Not run.

### SCH-104-12 — Preserve active-profile schedules when a second profile recovers

**Steps**

1. Schedule a shared library post for active profile A while profile B is paused or disconnected.
2. Record A’s scheduled time, then resume or reconnect B and reopen Calendar.

**Expected result** — B is scheduled in its eligible slot. A’s existing occurrence remains unchanged and is not duplicated.

**Actual result** — Not run.

### SCH-104-13 — Keep an independent active queue scheduling

**Steps**

1. Set up two eligible QA queues with separate targets. Pause queue A and leave queue B active.
2. Add distinguishable waiting content to both queues.

**Expected result** — Queue A stays unscheduled. Queue B continues to assign its eligible content to upcoming slots.

**Actual result** — Not run.

### SCH-104-14 — Avoid duplicate scheduling on refresh and repeated actions

**Steps**

1. Resume a blocked QA fixture with waiting content. Record the post, profile and slot after it appears.
2. Refresh Calendar twice and reopen the profile or queue controls. If the UI permits repeating Resume, repeat it once.

**Expected result** — Only one occurrence exists for each post, profile and slot. Refresh and repeated requests do not create duplicates.

**Actual result** — Not run.

### SCH-104-15 — Respect existing occupied slots during recovery

**Steps**

1. Use one occupied future slot and another available slot for the same profile. Pause then add a different library post.
2. Resume and compare the scheduled occurrences to the pre-pause baseline.

**Expected result** — Recovery leaves the occupied occurrence intact and uses the next eligible free slot according to the existing scheduling rules.

**Actual result** — Not run.

### SCH-104-16 — Use a valid future slot and profile timezone

**Steps**

1. Configure the profile timezone and one elapsed slot plus one eligible future slot. Pause or disconnect the fixture and add content.
2. Restore the fixture and compare the calendar time and displayed timezone.

**Expected result** — The recovered occurrence uses the eligible future slot. Its instant matches the configured profile timezone.

**Actual result** — Not run.

### SCH-104-17 — Resume safely with no eligible content or slot

**Steps**

1. In one run, leave no eligible content. In a separate run, leave eligible content but no configured future slot.
2. Resume or reconnect. For the second run, add a valid future slot afterward.

**Expected result** — Recovery creates no empty or invalid schedule, and the item without a slot remains available to the scheduler.

**Actual result** — Not run.

### SCH-104-18 — Exclude drafts and content awaiting approval

**Steps**

1. Prepare eligible library content plus a draft and a pending-approval post in a blocked queue.
2. Resume the queue and compare all three records.

**Expected result** — Recovery schedules only eligible content. The draft and pending-approval post retain their states.

**Actual result** — Not run.

### SCH-104-19 — Verify behavior for a one-off scheduled during a pause

**Steps**

1. Prepare a new one-off post for a paused queue or profile and choose a future time. Repeat separately for a disconnected profile.
2. Inspect save feedback and whether an executable occurrence is created. Restore the affected status and observe the one-off.

**Expected result** — Record whether the UI rejects scheduling or saves the post as held. While blocked, the post must not become executable. Confirm the intended one-off recovery rule before grading the exact status or slot.

**Actual result** — Not run.

### SCH-104-20 — Verify behavior for already-scheduled occurrences when paused

**Steps**

1. On a dedicated QA profile, create a future scheduled occurrence, then pause the profile before the due time. Repeat for queue pause and disconnection in separate runs.
2. Observe the scheduled item, the due-time outcome and its state after recovery.

**Expected result** — A blocked target must not receive a new executable occurrence while blocked. Confirm the intended hold, cancellation or reschedule rule for pre-existing occurrences before grading the exact state.

**Actual result** — Not run.

### SCH-104-21 — Verify scoped access for pause and resume

**Steps**

1. Use an approved member session without permission to manage the relevant profile or queue.
2. Inspect its controls and then repeat with the authorized owner.

**Expected result** — Existing role restrictions still apply. The owner can change the status and trigger recovery. The restricted member cannot change it.

**Actual result** — Not run.
