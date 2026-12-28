# RecurPost #1433 | Composer defaults
**Dev5 PASS for the tested composer flows.** Appdev1 reproduced the missing defaults. No regression observed in manual overrides.

28 Dec 2026 · Desktop Chrome setup and isolated Chromium comparisons at 1440 × 950

Created **qa-1433-Composer-Defaults** on Appdev1 with all 10 available profiles, no libraries and no invited members. Facebook and Instagram showed expired connections. Pinterest and YouTube were connected.

## Shared profile settings
Both environments showed the same saved values after independent logins.

| Profile | Previous setting | Appdev1 | Dev5 |
|---|---|---|---|
| yapper | Blank | [https://example.com/?board=yapper](appdev1-pi_destination_link.png) | [Same URL](dev5-pi_destination_link.png) |
| Steeve Roggers on YouTube | Entertainment | [Education](appdev1-default_yt_category.png) | [Education](dev5-default_yt_category.png) |

## Manual composer
Open Share a post → Create a post manually. Select the board, click Customize and open Pinterest. Add the channel and switch between tabs. Deselect the board and check YouTube alone. Select the board again and reopen Pinterest.

| Check | Appdev1 | Dev5 |
|---|---|---|
| Pinterest alone | [Blank](appdev1-pin-single.png) | [Saved URL](dev5-pin-single.png) |
| YouTube alone | [No selection, label says Entertainment](appdev1-yt-single.png) | [Education](dev5-yt-single.png) |
| Pinterest with YouTube | [Blank](appdev1-pin-mixed.png) | [Saved URL](dev5-pin-mixed.png) |
| YouTube with Pinterest | [Unselected](appdev1-yt-mixed.png) | [Education](dev5-yt-mixed.png) |
| Board reselected | [Blank](appdev1-pin-reselect.png) | [Saved URL](dev5-pin-reselect.png) |

Dev5 displayed “Default from Social Profiles” beside both fields and explained the per-post override. Appdev1 reproduced the reported issue. The profile picker and Customize flow were the same on both servers.

## Manual edits
Both servers preserved a custom URL and Music after switching tabs and adding MT Interiors. [Appdev1 Pinterest](appdev1-override-pin-extra.png) · [Dev5 Pinterest](dev5-override-pin-extra.png) · [Appdev1 YouTube](appdev1-override-yt-extra.png) · [Dev5 YouTube](dev5-override-yt-extra.png)

## Pinterest boards
Created public boards Food Ideas 1433 and Travel Ideas 1433 under Steeve's existing signed-in Pinterest session. [Workspace after connection](appdev1-12profiles.png) shows 12 profiles, 10 connected and 2 expired. The test links are distinct and remain configured on the shared QA database.

| Board | Appdev1 settings | Dev5 settings |
|---|---|---|
| Food Ideas 1433 | [https://example.com/?board=food](appdev1-Food.png) | [Same URL](dev5-Food.png) |
| Travel Ideas 1433 | [https://example.com/?board=travel](appdev1-Travel.png) | [Same URL](dev5-Travel.png) |

| Selection sequence | Appdev1 | Dev5 |
|---|---|---|
| Food | [Blank](appdev1-food-only.png) | [Food URL](dev5-food-only.png) |
| Add Travel | [Blank](appdev1-two.png) | [Mixed defaults](dev5-two.png) |
| Add yapper | [Blank](appdev1-three.png) | [Mixed defaults, no common URL](dev5-three.png) |
| Keep only Travel | [Blank](appdev1-travel-only.png) | [Travel URL](dev5-travel-only.png) |
| Type a custom URL, add Food | [Custom URL](appdev1-manual-two.png) | [Custom URL](dev5-manual-two.png) |
| Remove Travel | [Custom URL](appdev1-manual-one.png) | [Custom URL](dev5-manual-one.png) |
| Clear the URL | [Blank](appdev1-cleared.png) | [Blank with Reset to default](dev5-cleared.png) |

With conflicting links Dev5 explains that each board keeps its saved destination unless the user enters a common link. This avoids showing one board’s URL as the default for all three.

Changing selection order produced the same result. The [expanded Dev5 list](dev5-expanded.png) mapped Food, Travel and yapper to their respective URLs. [Entering a shared link](dev5-custom-three.png) overrode the display for this post.

## Dev5 reset checks
Reset restored the [Food URL](dev5-reset-pin.png), [Education category](dev5-reset-yt.png) and [mixed defaults for two boards](dev5-reset-mixed.png) after manual edits.

## Limits
Only one YouTube channel was available. Conflicting categories across multiple YouTube channels remain untested. No drafts, scheduled posts or live posts were created. Delivery and platform-side fallback behavior remain unverified.

