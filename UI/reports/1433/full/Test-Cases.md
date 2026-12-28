# RecurPost #1433 · Composer defaults

[Later Edit and defaults verification](Edit-and-Defaults.md) resolves A38 and reproduces B1.

**Hold UAT sign-off.** New-post defaults, mixed selections and resets passed. Draft persistence and media upload need fixes or investigation. [Five defect groups and reproduction steps](Bugs.md)

**105 checks · 85 Pass · 4 Inconclusive · 4 Blocked · 10 Fail · 2 Not run**

Counts represent assertions, including related checks within a workflow. They exclude retries. Failures can share one defect. UAT here means scenario testing by QA. Business approval is pending.

## Scope and method

- 28 Dec 2026, roughly 11:29–12:02 IST. Playwright desktop Chromium 159.0.8154.6 with fresh contexts per scenario and sequential actions inside each. Small sizes simulate viewport changes only. No physical devices, Safari or Firefox.
- [Dev5](https://dev5.recurpost.com) candidate and [Appdev1](https://appdev1.recurpost.com) baseline share workspace 900, qa-1433-Composer-Defaults. Owner Steeve. ROLE0, ROLE1 and ROLE2 denote Publisher, Editor and Contributor. Three approved assignments remain.
- Superworks #1433 and 14 Dec clarification cover saved Pinterest destination and YouTube category in one-off Customize, conflicting defaults and Entertainment fallback. Test inventory included 24 profiles, 13 boards and four channels. Explicit Education 27 and three unset channels. An unset API value can show Entertainment in settings. No delivery claim is made.
- [Baseline comparison](../README.md) and [earlier focused run](../framework-1128/README.md) supplied T1–T2 baseline and F17–F18 evidence. Other results use this extended run. [Role observations](Roles.log) retain only selected events.
- Contract checks used documented POST operations at https://dev5.recurpost.com/api with approved QA identities. Checked HTTP, JSON status and selected fields, not exhaustive schema conformance. [Workspace](https://developers.recurpost.com/#workspace_details) · [Profile](https://developers.recurpost.com/#social_account_details) · [Update](https://developers.recurpost.com/#social_account_rename) · [Options](https://developers.recurpost.com/#youtube_options) · [Draft save](https://developers.recurpost.com/#draft_save) · [Draft list](https://developers.recurpost.com/#draft_list)
- API evidence records UTC, operation, HTTP, body status and media type. The first 11 [read calls](api.json) were owner, next six Publisher and last six Editor. Field observations are summarized below. Raw authenticated bodies were excluded.
- [Settings restored](restored.json). [Text draft removed](cleanup.json) and [image draft removed](cleanup-image.json). No publish or scheduling. Further checks needed for Contributor API, explicit conflicting channel defaults, linked library content, date picker and real delivery.

## Functional · single and mixed selections

| ID | Result | Steps | Expected | Observed | Evidence |
|---|---|---|---|---|---|
| F1 | Pass | Select Food, then Customize → Pinterest | Use Food’s saved destination | Food URL prefilled with source label | [View](F1-base.png) |
| F2 | Pass | Add Travel to Food | No shared link should replace either board’s URL | Mixed defaults, no common value | [View](F1-mixed.png) |
| F3 | Pass | Remove Food | Use the remaining board’s value | Travel URL restored | [View](F1-travel.png) |
| F4 | Pass | Enter a URL with a query string and fragment. Set YouTube to Music and switch back | Keep both edits | Exact query and fragment survived. Category remained Music | [View](F1-edited.png) |
| F5 | Pass | Add Food while the manual link is active | Retain the manual common override and explain scope | Text explicitly applied the link to both profiles | [View](F1-manualMulti.png) |
| F6 | Pass | Reset Pinterest with two different defaults | Clear the common override | Mixed mode restored | [View](F1-resetMixed.png) |
| F7 | Pass | Inspect YouTube after Pinterest reset | Leave the independent category alone | Music remained selected | [View](F1-ytStillEdited.png) |
| F8 | Pass | Reset YouTube | Restore the channel setting | Education returned | [View](F1-resetYT.png) |
| F9 | Pass | Remove both boards and add Garden while YouTube stays selected | No prior URL carried over | Destination blank, Education retained | [View](F1-newBoard.png) |
| F10 | Pass | Remove all profiles and then select yapper | Refresh the destination from the new selection | yapper URL loaded | [View](F1-afterNone.png) |
| F11 | Pass | Set Garden to Food’s URL through the API. Select both | Display their identical link once | Food URL shown as the saved default | [View](Same-same.png) |
| F12 | Pass | Add Travel to those two boards | Switch to separate defaults | Mixed state for three boards | [View](Same-different.png) |
| F13 | Pass | Remove Travel from the three | Return to the common value | Food URL returned | [View](Same-back.png) |
| F14 | Pass | Change the configured YouTube default to Music via API and open a fresh composer | Display the updated category | Music shown with the profile source | [View](Same-music.png) |
| F15 | Pass | Add an unset channel and expand the two-channel list | Distinguish explicit and absent values | Music and No default set appeared separately | [View](Same-list.png) |
| F16 | Pass | Remove the unset channel | Return to Music | Music returned | [View](Same-backMusic.png) |
| F17 | Pass | Select all 13 boards in the earlier Dev5 run and expand details | No default copied between profiles | Three mapped links, ten unset entries | [View](../framework-1128/TC02-expanded.png) |
| F18 | Pass | Compare one and three unset channels in the earlier run | Explain the fallback without implying a saved selection | Both showed the placeholder and Entertainment explanation | [View](../framework-1128/TC05-unset-three.png) |

## UI, search and accessibility

| ID | Result | Steps | Expected | Observed | Evidence |
|---|---|---|---|---|---|
| U1 | Pass | Expand 13 profiles and enter fOoD | Case-insensitive match | Only Food and its link remained | [View](F3-search0.png) |
| U2 | Pass | Search garden | Show one result and unset state | Garden displayed No default set | [View](F3-search1.png) |
| U3 | Pass | Search no-such-1433 | Show an empty state | No profiles match your search | [View](F3-search2.png) |
| U4 | Pass | Search Travel with leading and trailing spaces | Ignore surrounding spaces | Travel alone with the correct link | [View](F3-search3.png) |
| U5 | Pass | Clear the search | Restore all results | 13 rows returned | [View](F3-search4.png) |
| U6 | Pass | Collapse the list | Preserve selection and mixed state | 13 selected, mixed indicator remained | [View](F3-collapsed.png) |
| U7 | Pass | Enter a Unicode path with query and fragment. Switch to YouTube and back | Retain characters without truncation | Full Hindi path and suffix returned | [View](F2-return.png) |
| U8 | Pass | Clear the edited field, then test reset after a further edit | Allow a blank per-post value and restore the saved link on reset | Blank was accepted and reset recovered Food | [View](F2-reset.png) |
| U9 | Inconclusive | Type not a valid url and blur | The product has no specified validation point for unsaved composer input | No inline warning on blur. Submission was not attempted | [View](F2-invalid.png) |
| U10 | Inconclusive | Paste a URL with surrounding spaces and blur | Trimming rules are unspecified | Spaces retained in the input. Storage behavior unknown | [View](F2-spaces.png) |
| U11 | Pass | Inspect form associations and Tab out of category | Both controls have labels and keyboard focus can move | One associated label each. Tab moved to an input | [View](F2.log) |
| U12 | Pass | Resize open composer to 390×844. Scroll destination into view | Field fits and its center is clickable | 283px field, pointer hit confirmed, document width matched viewport | [View](Small-pin.png) |
| U13 | Pass | Resize open composer to 390×844. Scroll category into view | Field fits and its center is clickable | 283px field, pointer hit confirmed, document width matched viewport | [View](Small-yt.png) |
| U14 | Pass | Resize open composer to 768×1024. Scroll destination into view | Field fits and its center is clickable | 661px field, pointer hit confirmed, document width matched viewport | [View](Tablet-pin.png) |
| U15 | Pass | Resize open composer to 768×1024. Scroll category into view | Field fits and its center is clickable | 661px field, pointer hit confirmed, document width matched viewport | [View](Tablet-yt.png) |
| U16 | Pass | Resize open composer to 1280×720. Scroll destination into view | Field fits and its center is clickable | 883px field, pointer hit confirmed, document width matched viewport | [View](Laptop-pin.png) |
| U17 | Pass | Resize open composer to 1280×720. Scroll category into view | Field fits and its center is clickable | 883px field, pointer hit confirmed, document width matched viewport | [View](Laptop-yt.png) |
| U18 | Pass | Resize open composer to 1920×1080. Scroll destination into view | Field fits and its center is clickable | 785px field, pointer hit confirmed, document width matched viewport | [View](Wide-pin.png) |
| U19 | Pass | Resize open composer to 1920×1080. Scroll category into view | Field fits and its center is clickable | 785px field, pointer hit confirmed, document width matched viewport | [View](Wide-yt.png) |

## UAT scenarios and regression

| ID | Result | Steps | Expected | Observed | Evidence |
|---|---|---|---|---|---|
| T1 | Pass | Compare Food on Appdev1 with Dev5 in Customize | Show the saved URL in the new build | Old field blank, Dev5 prefilled | [View](../appdev1-pin-single.png) |
| T2 | Pass | Compare the configured channel picker on both builds | Use the actual saved category | Old picker unselected with Entertainment text, Dev5 Education | [View](../appdev1-yt-single.png) |
| T3 | Pass | From Library open the composer for Travel and Steeve | Show Travel and Education | Both correct | [View](Library.log) |
| T4 | Blocked | Try to start with a linked library item | Verify defaults on existing content | No linked library available | [View](Library-landing.png) |
| T5 | Pass | Enter calendar query URL and Music, interact with date area and expand composer | Keep both edits | Values unchanged | [View](Calendar.log) |
| T6 | Inconclusive | Check date popup after date interaction | Calendar available when requested | No popup detected. Datepicker exception also seen before composer. No scheduling attempted | [View](Calendar.json) |
| T7 | Pass | Save Food and Steeve with caption, custom link, title and Music without media | Create one draft | Success status 200 and one draft in Queue | [View](SaveUI.json) |
| T8 | Pass | Reopen that draft and inspect YouTube | Restore post-specific values | Music and custom title retained | [View](Recall-yt.png) |
| T9 | Fail | Reopen the same draft and inspect Pinterest | Retain the override or warn before saving | URL blank after successful save. B1 | [View](Recall-pin.png) |
| T10 | Fail | Read the saved draft card and compare with unscheduled state | Unambiguous draft status | Scheduled date alongside Not scheduled yet. B2 | [View](Recall-card.png) |
| T11 | Fail | Save without original caption or media but with network fields set | Recover after validation | Body 400, disabled save and spinner after 12 seconds. B3 | [View](Blank.log) |
| T12 | Fail | Add fixture PNG in original editor | Preview upload | Image upload failed. B4 | [View](Media-upload.png) |
| T13 | Fail | Add PNG in Pinterest customization | Preview upload | Storage request failed. B4 | [View](ImageUI-upload.png) |
| T14 | Fail | Add MP4 to YouTube | Preview upload | Storage request failed. B4 | [View](VideoUI-upload.png) |
| T15 | Pass | Upload same PNG on Appdev1 and save Food with custom title and URL | Preview and draft saved | Thumbnail appeared and save succeeded | [View](ImageSeed.log) |
| T16 | Fail | Open Appdev1 image draft on Dev5 and inspect Pinterest | Keep title and link | Both empty, image and caption intact. B1 | [View](PairFix-image.png) |
| T17 | Blocked | Save and reopen a new Dev5 media draft with overrides | Both values retained | Fresh uploads blocked by B4 | [View](VideoUI-after.png) |
| T18 | Not run | Post now or schedule real content | Verify network delivery | Outside authorization | — |

## Role behavior in workspace 900

| ID | Result | Steps | Expected | Observed | Evidence |
|---|---|---|---|---|---|
| R1 | Pass | Log in separately before assigning Publisher, Editor and Contributor | Target workspace absent | Absent from all three selectors | [View](Roles.log) |
| R2 | Pass | Assign existing users, then sign in separately | Each sees the QA workspace | All three opened it | [View](Roles.log) |
| R3 | Pass | As Publisher open composer and select profiles | Saved link available | Pinterest default visible | [View](Publisher-defaults.png) |
| R4 | Pass | Inspect Publisher category | Saved category available | Channel default visible | [View](Publisher-youtube.png) |
| R5 | Pass | Expand Publisher profile list | Show per-profile state | List expanded | [View](Publisher-expanded.png) |
| R6 | Inconclusive | Check Editor and Contributor navigation with Create posts on | Entry path depends on approval policy | Neither offered Share a post. Confirm intended authoring route | [View](Roles.log) |
| R7 | Pass | Open Drafts as Editor and Contributor with own-only off | Owner draft visible | Both found QA draft | [View](Roles.log) |
| R8 | Pass | As Editor open owner draft with Edit others enabled | Open editor | Opened and displayed Music | [View](EditorActions-yt.png) |
| R9 | Fail | As Contributor inspect owner draft with Edit others off | No enabled save for another user’s draft | Save as Draft enabled. B5 | [View](ContributorActions-actions.png) |
| R10 | Fail | As Editor inspect publication controls without Publish | No unqualified publishing controls | Enabled Schedule and Post now. B5 | [View](EditorActions-actions.png) |
| R11 | Fail | Repeat as Contributor | No unqualified publishing controls | Both enabled. B5 | [View](Roles.log) |
| R12 | Not run | Submit another member’s changes or publish as a restricted role | Verify final enforcement | No member writes or publication attempted | — |

## API contracts · Dev5

| ID | Result | Steps | Expected | Observed | Evidence |
|---|---|---|---|---|---|
| A1 | Pass | user_login with approved owner key | 200, token and expiry fields | Token present, 3600 seconds and expires_at | [View](api.json) |
| A2 | Pass | workspace_list then resolve workspace by name | Unique intended workspace | Resolved workspace 900 | [View](api.json) |
| A3 | Pass | social_account_list and count unique IDs | Match workspace inventory | 24 unique including 13 Pinterest and 4 YouTube | [View](api.json) |
| A4 | Pass | workspace_details and workspace_members | Agree on assignments | 24 accounts and three assigned members | [View](api-more.json) |
| A5 | Pass | youtube_options without channel ID | Usable categories and languages | 15 categories including 10 Music, 24 Entertainment, 27 Education. 30 languages, no playlists | [View](api.json) |
| A6 | Pass | social_account_details for Food, Travel, Garden, yapper | String or empty default | Three distinct URLs and Garden empty | [View](api.json) |
| A7 | Pass | Read Steeve and CoreLogic channel details | Distinguish configured from unset | Integer 27 and null respectively | [View](api.json) |
| A8 | Pass | Publisher workspace_details | Role-appropriate account data | 24 accounts, six roles, three member emails | [View](api.json) |
| A9 | Pass | Publisher list profiles, read Pinterest details and YouTube options | Accessible | 24 reconnect values populated, link field and options returned | [View](api.json) |
| A10 | Pass | Editor workspace_details | Restricted management data | Zero accounts and roles there, own email only | [View](api.json) |
| A11 | Pass | Editor list profiles and load youtube_options | Composer inventory accessible | 24 accounts, empty reconnect values, options 200 | [View](api.json) |
| A12 | Pass | Editor social_account_details without Social Profiles permission | 403 | HTTP and JSON 403 | [View](api.json) |
| A13 | Blocked | Repeat API reads as Contributor | Compare role-specific response | No mapped Appdev1 key for this QA identity | — |
| A14 | Pass | social_account_details without id | Reject invalid input | HTTP and JSON 400 | [View](api-more.json) |
| A15 | Pass | social_account_rename without account_id | Reject invalid input | HTTP and JSON 400 | [View](api-more.json) |
| A16 | Pass | social_account_rename with only Garden ID | Reject invalid input | HTTP and JSON 400 | [View](api-settings.json) |
| A17 | Pass | social_account_rename Garden with xyz as URL | Reject invalid input | HTTP and JSON 400 | [View](api-settings.json) |
| A18 | Pass | social_account_rename Garden with ftp://example.com/test | Reject invalid input | HTTP and JSON 400 | [View](api-settings.json) |
| A19 | Pass | social_account_rename Garden with youtube_category 27 | Reject invalid input | HTTP and JSON 400 | [View](api-settings.json) |
| A20 | Pass | social_account_rename channel with pinterest_link | Reject invalid input | HTTP and JSON 400 | [View](api-settings.json) |
| A21 | Pass | social_account_rename channel with youtube_category 999999 | Reject invalid input | HTTP and JSON 400 | [View](api-settings.json) |
| A22 | Pass | Read profiles after rejected updates | No mutations | Garden empty and Steeve 27 | [View](api-settings.json) |
| A23 | Pass | Update Garden to Food URL then reread | 200 and exact match | Matched in API and composer F11 | [View](api-settings.json) |
| A24 | Pass | Update Steeve to 10 then reread | 200 and exact match | Music matched F14 | [View](api-settings.json) |
| A25 | Pass | Restore both and read again | Original defaults | Garden blank, Steeve 27 | [View](restored.json) |
| A26 | Pass | draft_list page 0 | Reject invalid request | HTTP and JSON 400 | [View](api-more.json) |
| A27 | Pass | draft_list per_page 51 | Reject invalid request | HTTP and JSON 400 | [View](api-more.json) |
| A28 | Pass | draft_list per_page 0 | Reject invalid request | HTTP and JSON 400 | [View](api-more.json) |
| A29 | Pass | draft_save missing account selection | Reject invalid request | HTTP and JSON 400 | [View](api-more.json) |
| A30 | Pass | draft_save without message or media | Reject invalid request | HTTP and JSON 400 | [View](api-more.json) |
| A31 | Pass | draft_list page 1 with per_page 1 | One matching record | One draft, two accounts | [View](api-more.json) |
| A32 | Pass | Filter by Food then by Steeve | Same draft for either account | Matching two-account record each time | [View](api-more.json) |
| A33 | Pass | Filter by Travel | Exclude unrelated draft | Zero matches | [View](api-more.json) |
| A34 | Pass | draft_save caption only for Pinterest, list by returned ID, delete fixture and recount | 200, correct account_count and saved text, original total restored | ID and text matched, count 1, cleanup verified | [View](validation.json) |
| A35 | Pass | draft_save caption only for YouTube with Music and private visibility, list by returned ID, delete fixture and recount | 200, correct account_count and saved text, original total restored | ID and text matched, count 1, cleanup verified | [View](validation.json) |
| A36 | Pass | draft_save caption only for both networks, list by returned ID, delete fixture and recount | 200, correct account_count and saved text, original total restored | ID and text matched, count 2, cleanup verified | [View](validation.json) |
| A37 | Pass | Remove only the two UI fixtures by exact marker and account IDs | No QA drafts left | Final list count zero | [View](cleanup-image.json) |
| A38 | Blocked | Compare two explicitly different saved YouTube categories at once | Mixed profile state | Only one explicit channel. Documented integer setter lacked a verified way to restore null on the others | — |


