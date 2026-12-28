# #1414 · Bluesky galleries and ten-minute videos

RecurPost Tech · Superworks PMS #1414 · Reviewed 17 December 2026

## Ticket review

The main regression risk is silent loss of images after the fourth item. Compare the final Bluesky record and rendered post with the ordered source files. A successful composer response alone cannot establish delivery.

Use the ticket’s explicit 2,000,000-byte image ceiling for each uploaded blob. The approximate 1,900 KB compression target is separate. The ticket gives both a 300 MB video goal and a request for headroom. Confirm the exact inclusive input cap **C**, units and processed upload target before judging size boundaries. The ticket does not prescribe a specific error message or fallback on quota service outage. Recovery, account isolation and cross-network checks are proposed regression coverage.

## Setup and execution

Use a fresh isolated session per case and variant, an approved QA account and an authorized test destination or sandbox. Use numbered images 01–20 with known dimensions, valid MP4s with measured duration and byte size, and unique post identifiers. Start composer cases from Share a post → Create a post manually → select the QA Bluesky profile. Use QA service traces or stubs for outbound record, quota and failure checks. Browser traffic alone may omit server-to-server calls.

Record the build, actual outcome, evidence and final status per variant. Run cases 02–05, 10, 14–18, 21–23 and 27–31 first. No tests have been executed.

## Images and gallery records

### BSKY-1414-01 — Publish one image

**Steps**

1. Attach image 01 with alt text. Open the Bluesky preview.
2. Publish and inspect the saved Bluesky record.

**Expected result** — One image renders with its alt text in `app.bsky.embed.images`.

**Actual result** — Not run.

### BSKY-1414-02 — Preserve the four-image format

**Steps**

1. Attach images 01–04 and preview.
2. Publish and compare every image with the saved record.

**Expected result** — All four appear in order using `app.bsky.embed.images`. No limit warning appears.

**Actual result** — Not run.

### BSKY-1414-03 — Switch to a gallery at five images

**Steps**

1. Attach four images, then add 05. Check preview and warnings.
2. Publish and inspect the embed type and items.

**Expected result** — `app.bsky.embed.gallery` contains five items. Image 05 survives publishing and the old four-image warning is absent.

**Actual result** — Not run.

### BSKY-1414-04 — Publish exactly ten images without truncation

**Steps**

1. Attach 01–10 in order and preview the count.
2. Publish once. Open the destination post and inspect every item, especially 05–10.

**Expected result** — One post contains ten ordered gallery items. Every numbered image is reachable.

**Actual result** — Not run.

### BSKY-1414-05 — Enforce the ten-image product limit

**Steps**

1. Attempt to attach 11 images, then repeat with 20 in a new case. Inspect validation before submitting.
2. Remove extras until ten remain and reopen preview.

**Expected result** — The UI explains the ten-image maximum and prevents an oversized submission or silent trimming. The warning clears at ten.

**Actual result** — Not run.

### BSKY-1414-06 — Return from gallery to four images

**Steps**

1. Attach five images and remove 03.
2. Publish the remaining four and read the record.

**Expected result** — The record uses `app.bsky.embed.images` with 01, 02, 04 and 05. No stale gallery remains.

**Actual result** — Not run.

### BSKY-1414-07 — Keep alt text paired after reordering

**Steps**

1. Attach ten images. Give each a unique alt including Unicode and punctuation. Leave 06 blank.
2. Move 10 to first position. Save a draft, reopen, publish and inspect each item.

**Expected result** — Order and alt text stay paired. Every gallery item has `alt`, including an empty string for 06.

**Actual result** — Not run.

### BSKY-1414-08 — Send correct dimensions and image blobs

**Steps**

1. Upload portrait, square and landscape images together in a five-item gallery.
2. Compare each processed image with its gallery item and repeat with four images.

**Expected result** — Each gallery item has a valid image blob, image MIME type and positive width and height matching its displayed proportions. The four-image post also renders with correct proportions.

**Actual result** — Not run.

### BSKY-1414-09 — Avoid legacy 900 KB compression

**Steps**

1. Use a detailed 1,600,000-byte JPEG in a single-image post and again as item 05.
2. Inspect the processed blob size, dimensions and detail against the source and configured target.

**Expected result** — Neither path forces the old 900 KB cap. Processing targets about 1,900 KB when compression is needed. A smaller output alone does not prove a defect.

**Actual result** — Not run.

### BSKY-1414-10 — Check the image byte boundary in both embeds

**Steps**

1. Use valid images of 1,999,999 and 2,000,000 bytes in separate runs, first as item 04 of four, then as item 10 of ten.
2. Publish and compare input and uploaded byte counts.

**Expected result** — Both sizes are accepted for processing. Each final blob is at most 2,000,000 bytes and every image remains present.

**Actual result** — Not run.

### BSKY-1414-11 — Handle an oversized image in a gallery

**Steps**

1. Use 2,000,001 bytes for image 07 among ten valid images. Repeat as a single image.
2. Inspect conversion or validation and compare the final item count if submitted.

**Expected result** — The app compresses within the byte limit or explains why it cannot proceed. It never silently omits the oversized item or sends an oversized blob.

**Actual result** — Not run.

### BSKY-1414-12 — Recover from a failed gallery upload

**Steps**

1. In a QA stub, fail the upload for image 06 of ten.
2. Check status, restore upload and retry the failed submission once.

**Expected result** — No partial gallery is reported as published. The retry produces one complete gallery with the intended order.

**Actual result** — Not run.

## Video processing and publishing

### BSKY-1414-13 — Cross the previous duration limit

**Steps**

1. Use MP4s of 180 and 181 seconds below 80 MB in separate runs.
2. Preview, publish and check complete playback for each.

**Expected result** — Both publish without a three-minute warning or truncation.

**Actual result** — Not run.

### BSKY-1414-14 — Publish up to ten minutes

**Steps**

1. Submit 599-second and 600-second MP4s separately, each well below the size cap.
2. Inspect the final record and seek to the last second on Bluesky.

**Expected result** — Both publish with full playback through the final frame.

**Actual result** — Not run.

### BSKY-1414-15 — Reject videos longer than ten minutes

**Steps**

1. Attach a 601-second MP4 below 80 MB and attempt to continue.
2. Replace it with a 600-second MP4.

**Expected result** — Validation explains the ten-minute maximum and prevents upload of the invalid video. The corrected file clears the warning.

**Actual result** — Not run.

### BSKY-1414-16 — Remove old video size caps

**Steps**

1. Use valid short MP4s of 81,000,000 and 110,000,000 bytes separately.
2. Submit each and verify processing and playback.

**Expected result** — Both files publish without the previous 80 MB or 100 MB rejection.

**Actual result** — Not run.

### BSKY-1414-17 — Check the configured video byte ceiling

**Steps**

1. Record the approved input cap C in bytes. Use short valid MP4s of C−1, C and C+1 bytes in isolated runs.
2. Compare validation and processed file sizes. Also probe 300,000,000 and 314,572,800 bytes if distinct.

**Expected result** — Files through C pass size validation. Above C, the app explains the limit or performs approved conversion before transfer. Record the effective cutoff. Exact boundary verdict awaits confirmation of C.

**Actual result** — Not run.

### BSKY-1414-18 — Publish a large ten-minute video

**Steps**

1. Choose a 600-second MP4 just below the approved size cap and ensure daily quota covers the file.
2. Publish once and follow processing until final status. Inspect destination playback.

**Expected result** — One playable video reaches Bluesky without truncation, duplicate records or a premature success status.

**Actual result** — Not run.

### BSKY-1414-19 — Preserve video alt and aspect ratio

**Steps**

1. Attach a vertical MP4, enter a unique Unicode alt and publish. Repeat with a landscape MP4.
2. Inspect `app.bsky.embed.video` and compare dimensions and alt with the source.

**Expected result** — Each video retains its own alt text and correct aspect ratio.

**Actual result** — Not run.

### BSKY-1414-20 — Handle large-file upload service selection

**Steps**

1. Use a large valid MP4 on a QA integration where plain blob upload is rejected.
2. Observe the chosen upload service and final record after processing.

**Expected result** — A supported video service handles the file directly or after blob rejection. One playable record is created. Direct use of the working service is acceptable.

**Actual result** — Not run.

## Daily upload limits

### BSKY-1414-21 — Check limits before transferring video

**Steps**

1. Stub sufficient daily video count and byte allowance for the selected account.
2. Submit a small MP4 and compare the order of quota and upload requests in server traces.

**Expected result** — `app.bsky.video.getUploadLimits` runs for the selected account before media transfer. Upload proceeds once.

**Actual result** — Not run.

### BSKY-1414-22 — Explain exhausted daily video count

**Steps**

1. Stub zero remaining videos with ample bytes.
2. Submit a valid short MP4 and inspect the message and upload calls.

**Expected result** — The error clearly identifies the daily video limit. No video bytes transfer and no success appears.

**Actual result** — Not run.

### BSKY-1414-23 — Explain insufficient daily bytes

**Steps**

1. Stub one remaining video and one byte less than the known upload size.
2. Submit and inspect the UI and server trace.

**Expected result** — The message identifies insufficient daily upload bytes. The video is not transferred or marked published.

**Actual result** — Not run.

### BSKY-1414-24 — Accept the last available upload

**Steps**

1. Stub one video remaining and exactly enough bytes for the prepared MP4.
2. Submit once. Return zero quota on the next preflight and try a second post.

**Expected result** — The first upload succeeds and the next attempt is stopped with a daily limit message.

**Actual result** — Not run.

### BSKY-1414-25 — Recover from an unavailable quota service

**Steps**

1. Simulate a quota lookup timeout, then restore a sufficient response.
2. Observe the error or retry and inspect the transfer count.

**Expected result** — The UI does not invent a quota exhaustion message or report false success. Recovery creates at most one post.

**Actual result** — Not run.

### BSKY-1414-26 — Isolate quota by Bluesky account

**Steps**

1. Select QA accounts A and B with zero and sufficient quota respectively.
2. Submit the same video for both. Inspect per-account status and destination records.

**Expected result** — A shows its own quota error. B uses its own allowance. No account inherits the other account’s quota or receives duplicates.

**Actual result** — Not run.

## Bulk, library, mobile and API coverage

### BSKY-1414-27 — Validate mixed bulk image rows

**Steps**

1. Import rows with 4, 5, 10 and 11 numbered images using the supported bulk template.
2. Inspect row warnings, correct the invalid row and process the batch. Compare each destination record.

**Expected result** — Only 11 exceeds the limit. Valid rows retain all media and use the appropriate embed. Bulk errors reference ten images.

**Actual result** — Not run.

### BSKY-1414-28 — Validate bulk video limits

**Steps**

1. Import separate MP4 rows of 181, 600 and 601 seconds, a valid 110 MB file and a file above C.
2. Inspect each row, correct invalid media and follow processing.

**Expected result** — Valid rows pass. Duration and size errors identify the affected rows and current limits. Publishing still checks daily quota.

**Actual result** — Not run.

### BSKY-1414-29 — Publish a saved library gallery

**Steps**

1. Save a ten-image library post, reopen it and edit item 09’s alt.
2. Queue the entry and inspect the destination record after dispatch.

**Expected result** — All ten items and the edited alt survive storage and dispatch. No legacy warning appears.

**Actual result** — Not run.

### BSKY-1414-30 — Apply library validation on edit

**Steps**

1. Edit a library post to contain 11 images. Separately try a 601-second video and an oversized video.
2. Replace each with valid media and save. Reopen each entry.

**Expected result** — Each invalid edit gives relevant feedback without silent data loss. Corrected versions persist with current limits.

**Actual result** — Not run.

### BSKY-1414-31 — Recheck quota at scheduled dispatch

**Steps**

1. Schedule a valid 600-second library video while quota is available.
2. Exhaust the stubbed quota before dispatch. Inspect History and upload calls.

**Expected result** — Dispatch checks current quota. History gives the daily limit reason and no video is transferred.

**Actual result** — Not run.

### BSKY-1414-32 — Expose current mobile configuration

**Steps**

1. Read the QA mobile configuration for Bluesky and compare units with composer limits.
2. On a refreshed mobile client, try ten and eleven images and 600- and 601-second videos.

**Expected result** — Mobile reflects ten images, 600 seconds and the approved size limits. Validation agrees with the composer.

**Actual result** — Not run.

### BSKY-1414-33 — Expose current public API configuration

**Steps**

1. Read Bluesky limits from the QA public API configuration. Normalize units before comparison.
2. Compare image count, image size, video length and video size with mobile and server validation.

**Expected result** — All exposed fields match the approved limits in their documented units. Compression targets remain distinct from hard ceilings.

**Actual result** — Not run.

### BSKY-1414-34 — Enforce limits on direct API submissions

**Steps**

1. Submit controlled QA requests for five, ten and eleven images, then 600- and 601-second videos individually.
2. Inspect responses, final records and any validation errors.

**Expected result** — Valid requests retain all media. Invalid ones identify the current limit without silent trimming or bypassing quota checks.

**Actual result** — Not run.

### BSKY-1414-35 — Keep other networks’ limits independent

**Steps**

1. Select Bluesky and another QA network with a lower image limit. Attach ten images.
2. Customize only the other network to its allowed count. Reopen both previews.

**Expected result** — Warnings identify the affected network. Bluesky retains all ten images and the other network keeps its own limits.

**Actual result** — Not run.
