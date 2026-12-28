# #1433 · Defect report

28 Dec 2026 · Dev5 · Chromium 159.0.8154.6 · qa-1433-Composer-Defaults · owner unless specified. Severity and priority are proposed. These observations do not establish which build introduced each issue. [Execution matrix](Test-Cases.md)

## B1 · Pinterest destination opens blank after draft save — High / P1

1. Select Food Ideas 1433 and Steeve Roggers. Add a caption, [Pinterest override](SaveUI-pin.png) and [YouTube Music and title](SaveUI-yt.png). Leave media empty.
2. Save as Draft. Check the [success response](SaveUI.json). Open Queue → Drafts → Edit → Customize.
3. Compare [Pinterest](Recall-pin.png) with [YouTube](Recall-yt.png).

Expected the override to survive or a warning before losing it. The URL was blank while Music and the YouTube title returned. [Editor](EditorActions-pin.png) and [Contributor](ContributorActions-pin.png) also saw the empty field.

Additional reproduction with media used the shared database. Save a Food-only PNG with [custom title and URL on Appdev1](ImageSeed-custom.png). [Dev5 reopened the image and caption](PairFix-image.png) with both Pinterest fields blank. This does not isolate the save layer from the read layer. Retest a Dev5-only image round trip after B4.

## B2 · Unscheduled card shows a scheduled date — Low / P3

Save the B1 draft without choosing a time and read its [Queue card](Recall-card.png). Expected only an unscheduled status or a clearly labelled creation date. Both a scheduled date and “Not scheduled yet” appear. No actual scheduling observed.

## B3 · Save stays busy after validation fails — Medium / P2

Select Food and Steeve. Leave original caption and media empty. Enter a Pinterest URL, YouTube title and Music, then Save as Draft. Expected an actionable validation message and a usable retry. [HTTP 200 with body status 400](Blank.json) returned Content validation failed. The media requirement was visible, but the [button remained disabled with one spinner](Blank.log) over 12 seconds later. [Screen](Blank-later.png) · [Earlier prolonged wait](Draft-late.png). No draft created.

## B4 · Dev5 upload fails for PNG and MP4 — High / P1

From a fresh composer use the local kanban-qa-image.png in [Original](Media-upload.png) and [Pinterest](ImageUI-upload.png), then kanban-qa-video.mp4 in [YouTube](VideoUI-upload.png). Expect thumbnail and usable media. Both [image](ImageUI.log) and [video](VideoUI.log) storage requests failed with net::ERR_FAILED at recurpost-dev-media.s3.amazonaws.com. [Same PNG on Appdev1](AppdevImage-after.png) worked. Environment or network involvement remains possible. Check Dev5 upload configuration and repeat from another network before assigning a root cause.

## B5 · Draft actions look available beyond role settings — Medium / P2

1. Compare [Publisher](Check-Publisher.png), [Editor](Check-Editor.png) and [Contributor](Check-Contributor.png) settings. Editor and Contributor lack Publish. Contributor also lacks Edit others.
2. As each restricted user, open the owner's draft from Queue. Inspect [Editor](EditorActions-actions.png) and [Contributor](ContributorActions-actions.png).
3. Expected unavailable actions to be hidden, disabled or explicitly identified as requests for approval. Both roles saw enabled Post now and Schedule for later. Contributor also saw enabled Save as Draft. [Control readings](Roles.log) show element ID, disabled, aria-disabled and class.

This is a UI finding. No restricted action was submitted. Server enforcement, copy-on-save behavior and approval routing are unverified.


## B1 follow-up · Editing an existing draft

On Dev5, change the Food [destination URL](FinalEdit-changedPin.png) and set YouTube to Sports. Save as Draft and reopen the same record. [Pinterest is blank](FinalEdit-afterPin.png) while [Sports and the edited title persisted](FinalEdit.log). [Full edit results](Edit-and-Defaults.md)
