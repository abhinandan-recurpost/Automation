# PMS #1420 — Reproduction steps

**Environment** — RecurPost Dev3, My Workspace, connected Bluesky QA account `mbapu.bsky.social`.

The run recorded two failed cases. The Avatar and Banner variants of BSKY-13 are listed separately below so each test can be reproduced independently.

## Repro 1 — BSKY-20 — A save containing a malformed link changes the saved profile

1. In Dev3, open **Social profiles → mbapu.bsky.social → Options → Edit profile**. Use a QA profile with empty Website and Links to mirror the original starting state.
2. Enter `https://example.com/` in **Website**.
3. Add `https://example.org/qa-one` with label `QA link 1` and `https://example.net/qa-two` with label `QA link 2`. Move the first link down so the second link appears first.
4. Select **Save to Bluesky**. Reload RecurPost, reopen the editor, and verify the Website and both links in their saved order.
5. Change only **Display name** to `QA preserve populated links`, save, then reopen the editor. Verify that the saved links still appear. Capture the Bluesky profile record or its CID as the baseline for the next attempt.
6. Add eight link rows with addresses `https://example.com/qa-3` through `https://example.com/qa-10`. Confirm **Links 10 / 10**.
7. Set the first **Link address** to `not-a-url`. Leave the other nine URLs valid.
8. Select **Save to Bluesky**. Read the stored Bluesky profile record again and compare its CID and links with the baseline from step 5.
9. Restore the original Display name, Website and Links after recording the result.

**Expected result**

The invalid link gets a clear validation message and the saved profile record is preserved.

**Observed in the original run and video retest**

The original run found that the provider record changed. The recorded retest confirmed that RecurPost converted the first address to https://not-a-url, displayed a success message, and saved all ten rows. The original Website, Links and Display name were restored afterward. [BSKY-20 video](evidence/dev3-bsky-20-reproduction.mp4)

## Repro 2 — BSKY-13 Avatar — Over-limit source PNG is compressed and saved

1. Open **Social profiles → mbapu.bsky.social → Options → Edit profile**. Record the current profile picture.
2. Select **Change profile picture** and upload [limit.png](fixtures/limit.png), which is exactly **1,000,000 bytes**.
3. Select **Save to Bluesky**. Reload and reopen the editor to confirm the image was saved.
4. Select **Change profile picture** again and upload [over-limit.png](fixtures/over-limit.png), which is **1,000,001 bytes**.
5. Select **Save to Bluesky**. Reload and reopen the editor. Check the saved avatar and its size in the Bluesky profile record.
6. Restore the original avatar.

**Expected result in the test case**

The 1,000,000-byte file saves. The 1,000,001-byte source file is rejected before upload with clear size validation.

**Observed**

The 1,000,000-byte avatar was stored at 1,000,000 bytes. The 1,000,001-byte source was accepted and stored as an 8,722-byte blob. The editor advertises automatic compression. The final blob is within Bluesky’s limit.

## Repro 3 — BSKY-13 Banner — Over-limit source PNG is compressed and saved

1. Open **Social profiles → mbapu.bsky.social → Options → Edit profile**. Record the current banner state.
2. Select **Change banner** and upload [limit.png](fixtures/limit.png), which is exactly **1,000,000 bytes**.
3. Select **Save to Bluesky**. Reload and reopen the editor to confirm the banner was saved.
4. Select **Change banner** again and upload [over-limit.png](fixtures/over-limit.png), which is **1,000,001 bytes**.
5. Select **Save to Bluesky**. Reload and reopen the editor. Check the saved banner and its size in the Bluesky profile record.
6. Restore the original banner state.

**Expected result in the test case**

The 1,000,000-byte file saves. The 1,000,001-byte source file is rejected before upload with clear size validation.

**Observed**

The 1,000,000-byte banner was stored at 1,000,000 bytes. The 1,000,001-byte source was accepted and stored as an 8,722-byte blob. The editor advertises automatic compression. The final blob is within Bluesky’s limit.

