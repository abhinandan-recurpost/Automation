# #1433 · Retention findings

## High · Kanban Edit shows profile defaults for a customized post

1. In Food and Steeve set a custom destination and Sports instead of Food and Education. Schedule the card and save.
2. Open the same post from Queue → Edit. Verify [kanbanupdated](CSVvalid-kbUpdatedpinterest.png) and [Sports](CSVvalid-kbUpdatedyoutube.png).
3. Open Kanban → Scheduled → card → Edit Post. Open Pinterest and YouTube.

Expected the saved values and saved-post labels in both routes. [Kanban](Kanban-kbAfterP.png) showed the Food default. [Field readings](Kanban.log) show the custom URL initially loaded before the displayed values became Food and Education. The same symptom appeared at earlier stages. The Queue result shows that the data survived this move. Saving the displayed defaults could cause an unwanted change. No claim of automatic data deletion.

## Medium · URL path and query casing change

Paste https://example.com/QA1433-Paste?case=One and save as draft. [Before](Paste-before.png) and [after](Paste-pasteReadpinterest.png) show /qa1433-paste?case=one. CSV also lowercased /csvEdited1433. Case-sensitive destinations may break. Preserve path and query casing.

## Correction to earlier B1

Normal keyboard entry retained the link twice. Clipboard paste retained the link with casing changes. Automated direct field filling sometimes reopened blank. The original blanket link-loss conclusion is unsupported. A separate first scheduled edit returned Bad request and kept old values. A retry saved successfully. The exact cause is unverified.

[Comparison and test evidence](Comparison.md)
