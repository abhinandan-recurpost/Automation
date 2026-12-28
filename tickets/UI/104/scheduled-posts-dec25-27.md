# Ticket #104 · Apptest scheduled posts

Verified on 24 December 2026 in [Calendar → Queue](https://apptest.recurpost.com/dashboard). Select **QA 104 Pause Dispatch Dec22** under `abhinandan@recurrpost.com`. All entries target the Bluesky QA profile `mbapu.bsky.social` in Asia/Kolkata.

After reloading the queue, I verified **57 distinct scheduled post IDs** and **10 additional library entries marked “To be scheduled”**. All 67 date and time combinations were distinct. See the [queue export](scheduled-posts-dec25-27.csv) for individual IDs, times and sources.

- 25 December 2026 — 19 scheduled, 4 library projections
- 26 December 2026 — 19 scheduled, 4 library projections
- 27 December 2026 — 19 scheduled, 2 library projections

## Confirmed schedules

- 45 one-off posts via Upload in Bulk using CSV. ID 8342452 was rescheduled in Queue from 9:00 AM to 8:30 AM on 25 December. It is counted once.
- 6 manual posts including the image on 26 December, plus one one-off also added to the One-time library (8342497).
- 1 Kanban post from Writing through Manager Review to Approve & Schedule, card 291 and post 8342504. Client approval was off for this QA card.
- 1 failed Bluesky post from 22 December scheduled again via History → Edit & retry. ID 8342137 is queued for 27 December at 7:20 PM.
- 3 posts created via the libraries’ Post now / Schedule action, each at 6:40 PM. Evergreen on 25 December (8342506), One-time on 26 December (8342507) and Seasonal RSS on 27 December (8342505). The queue labels these as one-time posts.

## Automatic library slots

- [Evergreen](https://apptest.recurpost.com/contentlist/5720) — 3 bulk-pasted posts projected on 25 and 26 December. Expiry set to 27 December.
- [One-time](https://apptest.recurpost.com/contentlist/5721) — 3 CSV posts and 1 copy from the one-off composer. The copy of 8342497 is projected for 27 December at 9:00 PM.
- [Seasonal](https://apptest.recurpost.com/contentlist/5722) — 10 posts imported from the [WordPress News RSS feed](https://wordpress.org/news/feed/). Three appear in automatic slots at 7:00 PM across the three days. All 10 articles expire on 28 December, after the seasonal window closes.

Library slots are recurring settings. They remain configured in these QA libraries. No immediate publish or Retry now action was used. This check covers scheduling only. Dispatch and pause behaviour at the scheduled times remain unverified.
