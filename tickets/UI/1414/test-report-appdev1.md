# #1414 · Appdev1 QA results

**Run date** — 17 December 2026 IST  
**Destination** — My Workspace → `mbapu.bsky.social`  
**Source** — [Ticket review and test cases](test-cases.md)

## Gallery publishing

- **BSKY-1414-01 — One-image publishing passed.** The Bluesky record used `app.bsky.embed.images` and contained one image. Custom single-image alt text remains unverified. [Published QA post](https://bsky.app/profile/mbapu.bsky.social/post/3n4tpvuju6q2l)
- **BSKY-1414-02 — PASS.** Four images published using `app.bsky.embed.images`. The Bluesky record contained all four. [Published QA post](https://bsky.app/profile/mbapu.bsky.social/post/3n4tobh6cqf2w)
- **BSKY-1414-03 — PASS.** Five images published using `app.bsky.embed.gallery`. The Bluesky record contained all five. [Published QA post](https://bsky.app/profile/mbapu.bsky.social/post/3n4toafzu5p2i)
- **BSKY-1414-04 — PASS for count and embed.** The composer retained all ten numbered images. RecurPost showed success and the Bluesky record contained ten items in `app.bsky.embed.gallery`. [Published QA post](https://bsky.app/profile/mbapu.bsky.social/post/3n4to27lcim2o) · [RecurPost confirmation](evidence/appdev1-gallery-published.png)
- **BSKY-1414-05 — 11-image rejection passed, copy issue observed.** The composer displayed 11 thumbnails. Selecting Post now opened “You have an error in Bluesky” and blocked publishing without a publish request. The warning said, “Media Limit: Bluesky allows only upto 10 images, the extra images will be ignored.” The last clause describes behavior different from the observed block. The 20-image and correction variants remain pending.
- **BSKY-1414-08 — Partial.** All ten gallery items had an `alt` field, a valid image blob and a 480×360 aspect ratio. The initial QA post used matching dimensions throughout.

## Video upload in the composer

- **BSKY-1414-13 — 181-second variant passed.** RecurPost showed Published. The Bluesky record used `app.bsky.embed.video` and the complete playback playlist totaled 181 seconds. [Published QA post](https://bsky.app/profile/mbapu.bsky.social/post/3n4toe2n6mr2p)
- **BSKY-1414-14 — 599 and 600 seconds published.** Both destination records used `app.bsky.embed.video`. The complete playback playlist totaled 600 seconds for the 600-second case. [599-second post](https://bsky.app/profile/mbapu.bsky.social/post/3n4tpwzu3vz2n) · [600-second post](https://bsky.app/profile/mbapu.bsky.social/post/3n4todnh4nn2w)
- **BSKY-1414-15 — 601-second rejection passed.** The clip loaded into the composer. Selecting Post now triggered “Media length Limit: Bluesky allows video posts with maximum 10 minutes only.” No publish request was observed.
- **BSKY-1414-16 — 110 MB variant passed.** A 110,000,000-byte source MP4 published. An 81,000,000-byte source finished transferring to RecurPost's media service. [110 MB QA post](https://bsky.app/profile/mbapu.bsky.social/post/3n4tpmnyaxb2t)
- **BSKY-1414-17 — Source-size behavior observed.** Appdev1 accepted and published a 300,000,001-byte source without a size warning. The published video blob was 76,130 bytes. Both large sources were valid 180-second MP4s with padding to set the source size. This confirms the 300,000,001-byte source was accepted on the tested path. A genuinely large uploaded blob and the agreed input cutoff still need verification. [300,000,001-byte source QA post](https://bsky.app/profile/mbapu.bsky.social/post/3n4tppvvoyc2a)

## Other coverage

- **BSKY-1414-05 — Follow-up.** A 20-image selection displayed the same ten-image warning. The 20-image submission was not attempted.
- **BSKY-1414-27 — Bulk preview and edit validation.** The CSV template mapped the Bluesky message and image URL columns. Preview retained 4, 5, 10 and 11 thumbnails in four rows. The 11-image row had no initial warning. Editing that row, adding the QA profile and saving its proposed schedule triggered the ten-image warning. The bulk batch was not scheduled.
- **BSKY-1414-29 — Library save, reopen and manual publish passed.** In a dedicated QA library, the ten-image draft retained the alt text on image 09 after reopening. **Post now / Schedule → Post now** published the saved content. The Bluesky record contained ten gallery items and the expected alt text on item 09. Scheduled dispatch remains unverified. [Published QA post](https://bsky.app/profile/mbapu.bsky.social/post/3n4tpyfhama2t)
- **BSKY-1414-30 — 11-image Library validation passed.** Adding image 11 and attempting Save raised the ten-image warning and left the draft at ten after reloading. The video variants remain unverified.
- **BSKY-1414-32 — Skipped at the user's request.** Mobile app and its configuration are outside this run.
- **BSKY-1414-33/34 — Public API blocked at authentication.** The available Appdev1 account key was rejected with a 401 in the login response body. The key was left unchanged. Configuration and direct submissions remain unverified. [RecurPost API documentation](https://developers.recurpost.com/)
- **BSKY-1414-20–26 and 31 — Unverified.** Controlled provider quota states, upload fallback and scheduled quota rechecks require a QA integration stub or server traces. The composer publish checks cannot establish these behaviors.
- Ten QA posts were published on the approved Bluesky profile across both runs. The 11-image and 601-second one-off submissions were blocked. Unlisted variants remain pending.
