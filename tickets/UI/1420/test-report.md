# PMS #1420 — Bluesky UI test report

**Date** — 10 December 2026 IST  
**Environment** — Dev3 at `https://dev3.recurpost.com`  
**Fixture** — My Workspace, connected Bluesky QA profile `mbapu.bsky.social`  
**Result** — 15 passed, 2 failed, 4 blocked, 1 partial

The tested build exposes Website, Links and Pinned Post. Full steps, expected behavior, observed results and evidence are in the [test cases](test-cases.md).

## Findings

- **BSKY-20 — Malformed link attempt changed saved profile data.** A normal Website plus Links save worked and link order survived reopening. Ten draft links were allowed. Submitting a malformed link alongside valid changes changed the Bluesky profile record, where this case expected validation to preserve it. A narrower follow-up hit a browser network change. The recorded repro confirmed that RecurPost saved https://not-a-url as the first of ten links and showed success. The original Website, Links and Display name were verified after cleanup. [Valid save and readback](evidence/dev3-website-links-readback.png)
- **BSKY-13 — The file-size behavior differs from the test expectation.** Both controls saved valid files of exactly 1,000,000 bytes. Both accepted a 1,000,001-byte source image and produced an 8,722-byte Bluesky blob. The editor describes automatic compression. The test plan expected rejection of the original oversized file, while the final uploaded blob stayed under the provider limit.
- **BSKY-18 — Record preservation was partial.** The same `self` record retained existing type, avatar reference and creation timestamp. A text-only edit also preserved populated link and pinned-post references when those fields were seeded. The fixture lacked labels and starter-pack metadata.

## Blockers

- **BSKY-15–17** — The available connection was healthy. These cases require QA fixtures for an upload failure, a profile-write failure after a successful upload, and an expired or revoked connection.
- **BSKY-19** — The approved QA workspace checks surfaced one connected Bluesky handle. A second distinct connected QA profile is needed.

## Cleanup

The final Bluesky provider read confirmed the original avatar blob, no banner, no pin, no links, and blank display name, bio, pronouns and website. The editor restored the display name to its original blank value. The provider normalized the formerly explicit empty `displayName` to an omitted optional field.

[Exact reproduction steps and image fixtures](reproduction-steps.md) · [BSKY-20 video](evidence/dev3-bsky-20-reproduction.mp4)
