# PMS #1419 — Facebook Page profile editing UI test report

**Run date** — 10 December 2026 IST  
**Environment** — Dev3, Chrome via the bundled Playwright CLI  
**Page** — My Workspace → Social profiles → Steffen Fitnes [Page]  
**Results** — 11 passed, 1 blocked, 1 partial. FB-UI-11 passed in the revoked-access run.

## Editor entry and baseline

The connected Page menu offered **Edit Page info**. The dialog identified Steffen Fitnes and loaded About, Description, Phone, Email, Website, and Hours. About and Description opened blank, Hours showed **Always open**, and the three contact fields held existing values. [Page menu](evidence/dev3-facebook-page-menu.png), [editor](evidence/dev3-facebook-editor-baseline.png), [contact baseline](evidence/dev3-facebook-contact-baseline.png)

The separate **Account settings** dialog covers RecurPost settings. The profile tests used **Edit Page info → Save to Facebook**.

## Case results

| Case | Result | Actual |
| --- | --- | --- |
| FB-UI-01 | PASS | The Page menu opened the editor and it loaded all six profile fields for Steffen Fitnes. |
| FB-UI-02 | PASS | About saved exactly at 99 and 100 characters. The 100-character value survived reload and Description stayed blank. [Readback](evidence/dev3-fb-ui-02-about-readback.png), [restore](evidence/dev3-fb-ui-02-restored.png) |
| FB-UI-03 | PASS | A 101-character About value produced a clear inline error. It did not persist. [Validation](evidence/dev3-fb-ui-03-about-limit.png) |
| FB-UI-04 | PASS | The two-line Description persisted after reload. About stayed blank. [Readback](evidence/dev3-fb-ui-04-description-readback.png), [restore](evidence/dev3-fb-ui-04-restored.png) |
| FB-UI-05 | PASS | Phone and Website saved in separate updates and persisted on reopen. The other contact fields retained their values. [Phone readback](evidence/dev3-fb-ui-05-phone-readback.png), [restored contact values](evidence/dev3-fb-ui-05-phone-restored.png) |
| FB-UI-06 | PASS | The single Email field saved a test address and reopened with that address. [Readback](evidence/dev3-fb-ui-06-email-readback.png), [restore](evidence/dev3-fb-ui-06-restored.png) |
| FB-UI-07 | PASS | Malformed email and website values produced validation feedback. Reopening confirmed the saved contact values. [Email](evidence/dev3-fb-ui-07-email.png), [website](evidence/dev3-fb-ui-07-website.png) |
| FB-UI-08 | PASS | Monday and Tuesday from 9 AM to 5 PM persisted after reload. Other days were closed in the weekly schedule. The first restoration check timed out. Retrying restored **Always open**, verified after reload. [Readback](evidence/dev3-fb-ui-08-hours-readback.png), [restore](evidence/dev3-fb-ui-08-hours-restored.png) |
| FB-UI-09 | PASS | The **Closes at** control is a read-only time picker and opened with a valid default. A partial closing time could not be typed. No incomplete hours range was saved. [Hours control](evidence/dev3-fb-ui-09-hours-controls.png) |
| FB-UI-10 | PASS | Cancel discarded a draft Website and Email change. A separate combined Website and Email save persisted after reopen. Both original values were verified afterward. [Cancel](evidence/dev3-fb-ui-10-cancel.png), [combined save](evidence/dev3-fb-ui-10-save-readback.png), [restore](evidence/dev3-fb-ui-10-save-restored.png) |
| FB-UI-11 | PASS after access revocation | On connection 44519, Save to Facebook returned HTTP 200 with application status 403. RecurPost displayed a clear Full control message and Reconnect. The original website was verified after reload. The earlier save with Partial access retained remains inconclusive. [Permission panel](evidence/dev3-fb-ui-11-revoked-permission-panel.png), [request and response](evidence/dev3-fb-ui-11-revoked-api.json) |
| FB-UI-12 | BLOCKED | The working connection let RecurPost edit the Page. The restricted shared-workspace menus did not expose Facebook grants. A separate connected fixture with the Page `MANAGE` task and without `pages_manage_metadata` is still needed. |
| FB-UI-13 | PARTIAL | Facebook showed the saved Description under **Details About Steffen Fitnes** in the mobile view. Facebook also showed the temporary Website and the hours status. Thursday and Friday, 9 AM to 5 PM, persisted in RecurPost, while the public Facebook Hours row showed **Open now** without individual weekday ranges. [Description on Facebook](evidence/facebook-followup-mobile-description.png), [public hours](evidence/facebook-followup-mobile-hours.png), [saved weekday schedule](evidence/dev3-facebook-followup-schedule.png), [temporary website](evidence/facebook-fb-ui-13-website.png) |

## Final state

A final reload in RecurPost verified all six original field values. The Facebook public view independently confirmed restoration of the original website and **Always open** hours state. Temporary test values were removed. [Final RecurPost readback](evidence/dev3-facebook-final-baseline.png)

Some fresh contexts timed out while the Page editor was opening or closing. The recorded outcomes use the successful retries and final readback.

## Follow-up checks

- Signed in with the four approved Dev3 accounts and inspected their default and accessible QA workspaces. The main and Steeve default-workspace sessions loaded the Steffen Fitnes editor. In `QA_join-Now_Emial_invitation`, Steeve and Abhi saw the same connected Page with only **Reconnect** and **Invite others to reconnect** in the card menu. That observation did not establish either Facebook permission state. Some workspace views timed out or did not expose Social profiles. The connection was preserved.
- Saved a temporary Description and Thursday and Friday hours of 9 AM to 5 PM, then verified the exact values after reopening RecurPost. The public mobile **Basic info** row showed **Open now**. Selecting **Hours** did not reveal a day-by-day schedule and the row exposed no expand control. A Facebook view that displays the weekly schedule is needed for independent day-by-day comparison.
- Saved the temporary Description again and verified the matching text directly on Facebook in the mobile **About → Details About Steffen Fitnes** tab. Restored the blank Description and **Always open** hours. A final RecurPost reload verified all six original fields. [Facebook Description](evidence/facebook-followup-mobile-description.png), [final RecurPost readback](evidence/dev3-facebook-followup-final-baseline.png)

### FB-UI-11 fixture check on Dev3

Signed in to My Workspace in a fresh browser session. Social profiles displayed **Ashvi Desai [Profile]** and one **Steffen Fitnes [Page]** card, both **Connected**. The Steffen card matched the existing Page connection from the earlier run. Opened **Edit Page info**, confirmed the fields loaded and closed with **Cancel**. The UI did not show which Facebook profile authorized the Page connection, so the expected missing-`MANAGE` error could not be attributed to this fixture. The test requires a Steffen Fitnes Page connection authorized through Ashvi Desai's Partial access login, or a dedicated equivalent Page if Dev3 disallows a second connection to the same Page.

### FB-UI-11 retest after reported Ashvi reconnection

Opened a fresh Dev3 session and selected **My Workspace → Social profiles → Steffen Fitnes → Edit Page info**. One Steffen Fitnes Page card was visible. Ashvi Desai was listed separately as a Facebook Profile. Changed only Website to a temporary test value. RecurPost displayed **Your Facebook Page was updated**, and the new value persisted after a reload. Restored the original Website, received the success message again, and verified the original value after another reload.

The active connection allowed a save. Its authorizing Facebook profile and Page `MANAGE` task were not visible in RecurPost, so the observed success does not establish behavior for a confirmed missing-`MANAGE` connection. [Save readback](evidence/dev3-fb-ui-11-retest-readback.png), [restoration](evidence/dev3-fb-ui-11-retest-baseline.png)

### FB-UI-11 after Ashvi's Page access was revoked

In a fresh Dev3 session, **My Workspace → Social profiles → Steffen Fitnes → Edit Page info** loaded normally. Saving only a temporary Website returned a permission rejection. The tested RecurPost connection ID was `44519`. The earlier identified Steffen Fitnes card used `44500`.

| Step | Browser request | HTTP result | RecurPost application result |
| --- | --- | --- | --- |
| Open editor | `POST /get_fb_page_info` with `smpa_id=44519` | 200 | `status: 200`. Editor loaded. |
| Save Website | `POST /save_fb_page_info` with `smpa_id=44519` and form field `changes={"website":"https://example.com/"}` | 200 | `status: 403`, an actionable `error` about giving the connected Facebook account Full control and reconnecting, and `needs_reconnect: 0`. |

The UI interpreted the application-level 403 as a failure even though the HTTP status was 200. It displayed **Facebook is not letting RecurPost edit this Page**, explained that Full control is required, and showed **Reconnect**. The response's HTML field did not contain the displayed heading or guidance. The original website was still present after reload. [Permission panel](evidence/dev3-fb-ui-11-revoked-permission-panel.png), [website readback](evidence/dev3-fb-ui-11-revoked-baseline.png)

The browser captured RecurPost's normalized response. The original server-to-server Meta Graph response and its error code or subcode were unavailable in the browser, so this verifies the RecurPost response-to-UI behavior. [Sanitized request and response](evidence/dev3-fb-ui-11-revoked-api.json)

[FB-UI-11 video recording](evidence/dev3-fb-ui-11-revoked-recording.mp4) captures the save attempt, application status 403, permission panel and original Website readback.
