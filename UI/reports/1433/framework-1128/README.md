# RecurPost #1433 · Dev5 composer regression
RUN-1433-20261228 · 28 Dec 2026 · Chromium 159.0.8154.6 · 1440 × 950 · Build unknown

**Scope** One-off manual composer, Customize tabs, account owner in qa-1433-Composer-Defaults. Each scenario used an isolated login. No profile edits, drafts, scheduling or publishing. [Execution log in UTC](events.log) · [Prior Appdev1 comparison](../README.md).

**Sources** RecurPost Tech #1433, Expected Behaviour (REQ-1 Pinterest and REQ-2 YouTube). The 14 Dec developer comment describes the risk of copying a single default across profiles and the Entertainment fallback (REG-1). The mixed-selection and reset checks cover that risk.

| ID | Requirement and risk | Observed result | Verdict |
|---|---|---|---|
| TC01 | REQ-1/2 · 4×5 | [Food URL](TC01-food.png) and [Education](TC01-category.png) populated. Manual changes survived tab switches. Reset restored [both](TC01-pin-reset.png) [defaults](TC01-yt-reset.png). | PASS |
| TC02 | REG-1 · 5×4 | [13 boards](TC02-thirteen.png) showed 3 distinct saved URLs and 10 unset entries in the [list](TC02-details.png). Removing 12 restored [Travel](TC02-travel.png). | PASS |
| TC03 | REG-1 · 4×4 | [Garden has no URL](TC03-garden-settings.png). Adding [Food](TC03-blank-food.png) did not copy its link to Garden. Removing Food left [Garden blank](TC03-back-blank.png). | PASS |
| TC04 | REG-1 · 5×4 | [Four channels](TC04-expanded.png) kept separate defaults. Selecting Music then [resetting](TC04-reset.png) restored mixed mode. Keeping only Steeve restored Education. | PASS |
| TC05 | REG-1 · 3×4 | [One](TC05-unset-single.png) and [three](TC05-unset-three.png) unset channels showed Select Content Category and explained Entertainment as the publishing fallback. | PASS |

**UX observation** [Profile settings](TC04-settings-0.png) displayed Entertainment for the three channels that the composer identified as unset. The composer explains the fallback. Whether settings should distinguish a fallback from an explicit selection is unspecified.

**Coverage** 5/5 checks passed on their latest valid runs. Both requested fields covered. TC03 first targeted the background profile card and timed out. The rerun targeted the composer. No confirmed defect. The UI fix passed for the tested scenarios. Multiple distinct explicitly saved YouTube categories and actual platform delivery were outside this run.

