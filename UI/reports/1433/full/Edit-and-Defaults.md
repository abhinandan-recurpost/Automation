# #1433 · Edit and configured defaults follow-up

28 Dec 2026 · Dev5 · qa-1433-Composer-Defaults · owner · shared Appdev1 data

## Saved settings

All 17 profiles now have explicit defaults. Applied the same QA URL pattern as Food and Travel, using https://example.com/?board= followed by the board keyword. Existing values were preserved. [Per-profile results](ProfileDefaults.json) contain name, changed flag and verified value. [API calls](profile-checks.json) show the read, update and read-back sequence. These changes remain in place.

| Network | Preserved | Added |
|---|---|---|
| Pinterest | Food, Travel, yapper | Art, Books, Design, Fashion, Fitness, Garden, Home, Music, Nature, Sports |
| YouTube | Steeve Roggers — Education (27) | Abhi Tiwari — Music (10), CoreLogic — Science & Technology (28), PSM rs — Sports (17) |

## Follow-up checks

| Check | Steps and expectation | Result |
|---|---|---|
| E1 | Load each connected board and confirm a nonempty URL, then expand all 13 in Customize | Pass · [13 distinct URLs](VerifyAll.log) |
| E2 | Read four saved category IDs and select the channels alongside all boards | Pass · [17 selected with mixed channel defaults](VerifyAll-mixed.png). Resolves A38 in the [original run](Test-Cases.md) |
| E3 | Expand the four channels and compare with the API | Pass · [All four labels matched](YTfour.log) |
| E4 | Apply Music to the four channels for this post only | Pass · [Scope explicitly stated](YTfour-override.png) |
| E5 | Reset the override | Pass · [Each channel retains its own category](YTfour-reset.png) |
| E6 | Save a caption-only draft with Food and Steeve, link, Music and title. Open Queue → Drafts → Edit | Pass for [Music](FinalEdit-beforeYT.png), overriding Education. The initial title read empty in this run despite the earlier successful title test. Cause inconclusive |
| E7 | Check the first saved Pinterest override | Fail · [Blank](FinalEdit-beforePin.png), reproducing B1 |
| E8 | Replace the [destination](FinalEdit-changedPin.png), set [Sports and a new title](FinalEdit-changedYT.png), Save as Draft and reopen | Pass for YouTube · [Sports](FinalEdit-afterYT.png) and QA1433 after [read back](FinalEdit.log) |
| E9 | Check destination after editing the existing draft | Fail · [Empty URL](FinalEdit-afterPin.png) after successful update. See [B1](Bugs.md) |

No live publish or scheduling. The draft was media-free. [Fixture cleanup](edit-cleanup.json). The original test matrix is a historical snapshot before the permanent QA configuration changes.

