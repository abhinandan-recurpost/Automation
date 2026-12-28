# Facebook video audio posting QA

**Run date** — 15 December 2026 IST  
**Environments** — Staging and Apptest  
**QA fixture** — Steffen Fitnes Facebook Page and an 8-second MP4 with an original audio track

## Observed results

- **Feed** — The video loaded on both servers. Video options showed Change thumbnail and Delete video. Facebook options showed First Comment. No audio attachment or mixer control was available.
- **Story** — The video loaded on both servers. Video options showed Delete video. Facebook options showed First Comment. No audio attachment or mixer control was available.
- **Reels** — The video loaded on both servers. Video options showed Change thumbnail and Delete video. Facebook options showed the AI disclosure and First Comment. No audio attachment or mixer control was available. The same result was observed when uploading through Original and resetting Facebook media to the Original. [Staging Reels](evidence/facebook-audio-staging-reels.png) · [Apptest Reels](evidence/facebook-audio-apptest-reels.png)

Each Facebook post type was selected on its own. The Facebook Add Media dialog listed JPG, PNG, GIF, MP4 and MOV. Composer inspection found Add audio controls under Instagram customization.

## Publishing outcome

**Blocked before publishing on both servers.** The Facebook composer did not expose the two audio volume controls needed to set attached audio to 0 and original video audio to full. No post was submitted, so neither the Staging posting failure nor the Apptest fix was verified.

## Instagram follow-up on 15 December 2026

**Profile** — My Workspace → steffen__heree [Business Profile]. The licensed music picker loaded for this account on both servers. The original login method was supplied by the tester and was not independently confirmed.

### Feed and Story — audio availability

On each server, open Share a post → Create a post manually, select only the business profile, choose Customize → Instagram, select just the format under test and upload the 8-second MP4 with original audio. Expect the track mixer only where supported. Neither Feed nor Story offered Add audio on either server. No Feed or Story post was submitted.

### Reels — minimum track volume with full original audio

1. In a fresh session, follow the same steps with Reels alone. Turn off Share on Feed too before publishing.
2. Under Instagram options → Audio (Reels only), click Add audio. Choose On And On by Julia Gartha.
3. Move Track audio fully left and Original audio fully right. Try decreasing Track audio once more.
4. Click Post now once and check View in History for the profile, track and final status.

**Expected** — A permitted mix should publish. The reported regression was a posting failure at 0/100.

**Staging** — 0/100 was selectable. History showed Published for steffen__heree at 5:22 PM with the selected track. Failure did not reproduce in one attempt. [Composer](evidence/ig-audio-staging.png) · [History](evidence/ig-history-staging.png)

**Apptest** — The track slider stopped at 1 even after pressing Left again. 1/100 published at 5:22 PM. The UI prevents the zero input. Backend handling of zero remains untested. [Composer](evidence/ig-audio-apptest.png) · [History](evidence/ig-history-apptest.png)

Two Reel submissions total. History verified the track name and publishing status. Instagram playback and the delivered volume balance were not independently verified.
