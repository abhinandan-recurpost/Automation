# PMS #1420 — Bluesky profile editing test plan

**Status** — Executed on Dev3. See the [test report](test-report.md) and the actual results in the [test cases](test-cases.md).

## Objective

Verify that RecurPost can read and edit a connected Bluesky profile using its existing app-password connection. Check that valid changes persist in RecurPost and Bluesky, validation is clear, and unedited profile data is preserved across a save.

## Scope

- Cover the profile editor, prefilled data, single-field and combined saves, cancellation, optional text clearing, and desktop and mobile usability.
- Check the 64-grapheme Display name, 256-grapheme Bio, and 20-grapheme Pronouns limits. Use composite emoji and decomposed characters to verify the counters and paste boundaries.
- Check PNG and JPEG for both Avatar and Banner. Verify valid files at exactly 1,000,000 bytes and rejection of valid files one byte above that limit. Check invalid formats, upload failures and profile write failures with approved QA fixtures.
- Compare visible error messages for single-field and multi-field saves under the same confirmed failure. Include a combined text-only save with website or links untouched and a text-plus-link save if that feature is approved. This covers the field-combination gap from #1419.
- Verify that updates write the existing `app.bsky.actor.profile` record at key `self` and retain untouched fields. Use an authorized read-only record comparison or sanitized QA trace for fields the UI cannot show.

### Pending scope decisions

- **Website and Links** — Confirm whether the release writes the legacy `website` field, the newer `links` field, or both. Existing links and legacy website data are included in preservation checks when present. BSKY-20 follows the approved behavior.
- **Pinned Post** — Confirm whether the release exposes post selection and whether clearing a pin is supported. Existing pinned-post references are included in preservation checks. BSKY-21 applies if editing ships.
- **Testing server** — The PMS Testing Server field is blank. Record the QA URL and deployed build before execution.

## Fixtures and data

- An approved RecurPost QA login and an already connected, dedicated Bluesky QA account. Have an authorized way to view the same account on Bluesky.
- A profile with baseline display name, bio, pronouns, avatar and banner. Keep the original media available for restoration. Use a profile with populated optional record fields for the preservation check. Record which fields were actually present.
- Valid PNG and JPEG files, unsupported GIF or WebP and non-image samples, and valid boundary files with verified byte counts. Use visually distinct test images to distinguish replacements from cached images.
- For failure and isolation cases, use a dedicated invalid-session fixture, approved upload and write failure fixtures, and a second connected QA account where needed. Record a case as blocked if its fixture is unavailable.
- For conditional cases, prepare approved HTTPS links and existing QA posts only as applicable to the agreed scope.

## Execution and evidence

1. Run the [22 test cases](test-cases.md) through the normal UI using the bundled `playwright-cli` skill. Start each case in a fresh browser context and use the assigned test account.
2. Capture the baseline, then run editor entry, successful text edits and validation, followed by images, error paths, preservation and conditional cases. Verify the approved test values after reload and on Bluesky where the field is visible.
3. For save errors, record the exact visible message and the browser-facing API error when available. Use an authorized QA trace if an assertion requires the upstream error, upload order or full profile record. Correlate API and UI evidence for the same attempt.
4. Restore original values and media after each successful test change. Reopen RecurPost and verify the restoration on Bluesky where observable. Stop additional writes on that account if restoration cannot be verified.
5. Fill in Actual result for each case with observed values, status and evidence. Record environment, build and fixture identity. Keep app passwords, cookies and tokens out of evidence.

## Completion criteria

- Confirmed in-scope cases have observed results or a specific blocker. Conditional cases are updated once the release scope is confirmed.
- Valid changes persist across reload, invalid submissions preserve the baseline, and equivalent save failures have consistent user-facing guidance.
- Record preservation and QA account restoration are verified. Any verification limited by provider visibility or missing fixtures is documented.

## Technical references

- [Bluesky profile record lexicon](https://github.com/bluesky-social/bsky/blob/main/lexicons/app/bsky/actor/profile.json)
- [AT Protocol putRecord lexicon](https://github.com/bluesky-social/atproto/blob/main/lexicons/com/atproto/repo/putRecord.json)
- [AT Protocol uploadBlob lexicon](https://github.com/bluesky-social/atproto/blob/main/lexicons/com/atproto/repo/uploadBlob.json)

