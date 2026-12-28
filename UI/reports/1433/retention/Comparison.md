# #1433 · One-off Create vs Edit

Dev5 · 28 Dec 2026 · desktop Chromium 1440 × 950 · Food Ideas 1433 and Steeve Roggers · workspace qa-1433-Composer-Defaults. Comparison of captured screens and field readings from the retention run.

**The controls are similar. Value source and reset behavior depend on the entry point.** Scheduled Queue Edit retained the post overrides. Kanban Edit displayed profile defaults for the same scheduled record.

| Entry point | Pinterest and YouTube | Source and actions |
|---|---|---|
| One-off Create | [Destination link](../full/F1-base.png) and [Content Category](../full/F1-resetYT.png) | Default from Social Profiles. Overrides show [Reset to default](Scheduled-manual1433.png). Profile selection on left, composer in center, preview on right. |
| Draft Edit | [Destination](Paste-pasteReadpinterest.png) and [Music](Paste-pasteReadyoutube.png) | Saved with this post. Save as Draft, Schedule for later and Post now available. |
| Scheduled Queue Edit | [Custom link](Scheduled-scheduledpinterest.png) and [Sports](Scheduled-scheduledyoutube.png) | Saved with this post. Wider editor without left profile list. Date/time and Save replace the immediate publishing actions. Changed link shows [Reset to saved value](Scheduled-manualEdit1433.png). |
| CSV after scheduling | [Custom link](CSVmulti-scheduledCSVpinterest.png) and [Sports](CSVmulti-scheduledCSVyoutube.png) | Same saved-post source. [Reset to saved value](CSVmulti-csvupdated.png) after link change. Before scheduling, [CSV preview edit](CSVmulti-csvEdited1433.png) used the create-style reset. |
| Kanban Scheduled → Edit Post | [Food profile link](Kanban-kbAfterP.png) and Education, ID 27 | Default from Social Profiles. Profile selection remains visible. Compare the same record in [Queue Pinterest](CSVvalid-kbUpdatedpinterest.png) and [Queue YouTube](CSVvalid-kbUpdatedyoutube.png). |

## Retention checks

Expected each edit route to present the latest saved post values after opening the network tabs. Reset wording was compared visually. Clicking Edit reset was not verified here.

| Flow | Action and observation | Verdict |
|---|---|---|
| Draft | Type a link, save, reopen, type a second link, save and reopen. [First](Draft2-typedReopen.png) and [second](Draft2-retyped.png) values retained with Sports. | Pass |
| Draft paste | Paste a [case-sensitive URL](Paste-before.png), save and [reopen](Paste-pasteReadpinterest.png). Path and query were lowercased. Music retained. | Fail on exact URL |
| Manual scheduled | Schedule March 23 with manual1433 and Sports. Reopen in Queue. Both correct. First change returned Bad request. Retry with new1433 and Music, switch to Original, save, reopen. [Link](Scheduled-retryOpenpinterest.png) and [category](Scheduled-retryOpenyoutube.png) correct. | Passed on retry |
| CSV | Import both profiles and video, edit preview, schedule March 25, reopen. Sports retained but mixed-case path lowercased. Edit to csvupdated and Music, save and reopen. [Link](CSVmulti-updatedCSVpinterest.png) and [category](CSVmulti-updatedCSVyoutube.png) correct. | Partial |
| Idea → Writing | [Idea](Kanban-idea.png) has no separate destination/category check. Convert to post, set [custom values](Kanban-preWriting.png), move to Writing and reopen. [Food](Kanban-WritingP.png) and Education displayed. | Fail |
| Writing → Save | Change to write1433 and Sports, save and reopen in Writing. [Defaults displayed](Kanban-WritingSavedP.png). | Fail |
| Writing → Design | [Change both fields](Kanban-move1433.png) and move from composer. Open Design. Custom link loaded then [Food displayed](Kanban-DesignP.png). Education replaced Music. | Fail |
| Design → QA Review | [Move from card editor](Kanban-cardAdvance.png) without changing content. Reopen Edit Post. Loaded move1433, then [Food](Kanban-ReviewP.png) and Education displayed. | Fail on reopen |
| QA Review → Client Review | Set review1433 and Music, add March 26 schedule, send QA card to client stage. [Client Review](Kanban-ClientP.png) showed defaults. | Fail |
| Client Review → Scheduled | Owner approved QA card. [Kanban](Kanban-ScheduledP.png) showed defaults. Queue showed [review1433](CSVvalid-KBqueuepinterest.png) and [Music](CSVvalid-KBqueueyoutube.png). | Different across entry points |
| Scheduled Kanban update | Set kanbanupdated and Sports in Kanban, save, reopen via both routes. Queue retained both. Kanban displayed defaults. | Fail in Kanban |

[Separate findings](Findings.md) · [Queue after cancellation](CSVvalid-finalQueue.png) · [Board after cancellation](Kanban-afterCancel.png). No live publishing. All four test schedules cancelled, including the YouTube-only CSV control. Temporary test drafts removed. The QA workflow was created for this run. QA source video came from Appdev1 because direct Dev5 upload stalled.

