# Kinfolk — Google Photos Quest

A full-page, Material-inspired Chrome extension experience for reviewing photos **on photos.google.com**.

## Install

1. Download or clone the repository.
2. Open Chrome > `chrome://extensions`.
3. Enable **Developer mode** and select **Load unpacked**.
4. Pick the repository folder, open https://photos.google.com/, and click the Kinfolk toolbar icon.
5. Scroll Google Photos to load photo tiles, activate Kinfolk, and scan visible photos.

## What works in this first build

- Full-page responsive workspace, no popup or sidebar.
- Home, Review Quest, People labels, and Help screens.
- Review photos currently rendered in the page; confirm a person, mark no person, or flag a correction.
- Local review history, distinct person labels, XP, and progress stored using `chrome.storage.local`.
- Exit or return instantly to the native Google Photos page.
- Existing SnapStream icon files retained.
- Minimal permissions scoped to Google Photos; no backend and no uploads.

## Important limitations

The extension **does not** have unrestricted access to the entire Google Photos cloud library. Google Photos only renders a portion of photos as you scroll. Images captured by a visible-page scan may include other rendered imagery, and the image URL is an imperfect identifier: the scan is best-effort. The progress denominator means discovered photos, not all cloud photos.

The browser extension **does not** programmatically modify Google Photos People & Pets groups or album memberships. Local labels are not synced to Google Photos. Use the native Google Photos interface for real album changes. A robust, supported write path is subject to further API review and permission limits.

No automatic face recognition is performed. Google Photos API policies prohibit generating face clusters from API-accessed images. No proprietary internal Google Photos APIs or hidden network endpoints are used.

## Development

The new extension entry is `manifest.json`, `kinfolk/background.js`, and `kinfolk/content.js`. The historical SnapStream implementation may remain in the repository for recoverability but is not loaded by the manifest.

## Privacy

All review records stay in the browser's extension storage. Photo URLs are held in memory for the current session and are not stored or sent to a Kinfolk server.

## Roadmap

- User-assisted native album operations with verified saved state.
- Stable local photo identity and improved scan coverage.
- Accessibility, keyboard controls, performance tests.
- A complete policy review before any face detection functionality.

## Automatic scan pacing (December 2026)

The dashboard offers **Careful auto-scan** (default) and **Thorough scan (slower)**. Both automatically traverse the rendered Google Photos gallery with overlapping scroll increments. Careful advances by about 40% of the viewport, waits at least 1.1 seconds, then checks loading thumbnails until stable or a 6.5-second cap. Thorough advances about 30%, waits at least 1.8 seconds, and checks up to 11 seconds. Both include an end-of-gallery settling check.

These are heuristic thumbnail loads, **not** guaranteed coverage or access to full-resolution 70 MB originals. The number shown represents discovered candidate image URLs and may differ from the actual account photo count. Native Google Photos data is neither deleted nor modified by scanning. Do not close the tab or navigate away during the scan. 

## Native Google Photos people review

Use the **Google People** tab in Kinfolk to open Google Photos' actual **People & Pets** interface (`https://photos.google.com/people`). There, Google Photos supports naming existing detected face groups, merging duplicate groups after confirmation, and correcting detected face labels through the native photo Info → People → Edit controls. These changes are saved in Google Photos; Kinfolk's local Photo Quest names are **not** synced to Google's private face groups. No automated private API calls or destructive actions are performed. For complete official instructions see https://support.google.com/photos/answer/6128838?co=GENIE.Platform%3DDesktop&hl=en .

## Kinfolk Swipe Quest (People Review beta)

Open Kinfolk on Google Photos and choose **Review Quest**. Select or type a person in **Reviewing person**, then review candidate photos by gesture or mouse/keyboard:

- **Swipe right / Right Arrow**: confirm current candidate for the selected person.
- **Swipe left / Left Arrow**: mark wrong person and enter the correct person's name or `Unknown`.
- **Swipe up / Up Arrow**: review later.
- **Z / Undo**: revert the last local decision.
- Use the Careful or Thorough auto-scanner to collect more candidate images.

Records are saved in `chrome.storage.local`. Wrong-person labels receive the explicit status `needs-google-correction`. No face label is changed in Google Photos by a swipe. The current browser scanner cannot reliably map thumbnails to Google's private People & Pets face group identities, and the Photos Library API does not grant full access or face-group write operations. Only use **Google People** and Google's native interface to make actual name/group changes. This stage is a functional interaction prototype and **not** a completed Google Photos synchronization system.

For full functionality, follow-up work requires testing Google Photos' native UI for an authorized workflow, matching each review candidate to a specific native group, and verifying results inside Google Photos. Do not treat XP or local statuses as proof of remote updates.

## Google Photos People & Pets handoff — limitations and safety

To link a group for review, navigate in native Google Photos to a specific named person, then open Kinfolk and choose **Review Quest → Link current People group**. The URL is saved locally and a shortcut returns you to that group. **Corrections** lists wrong-person decisions made during the swipe review and lets you return to Google Photos to apply native fixes.

**This is not automatic face-group synchronization.** Google Photos' public API provides no endpoints for reading or writing the existing People & Pets group graph. The companion captures only rendered gallery media; it cannot verify that a candidate thumbnail is a particular face, or apply changes to native group assignments. A correction remains explicitly queued until completed through the Google Photos UI. Do not assume a swipe modified your actual cloud library.

Official help: https://support.google.com/photos/answer/6128838?hl=en .

## Native photo correction handoff

Kinfolk now retains a native Google Photos link for a scanned candidate **only when a real same-origin photo link appears in the rendered page**. On the swipe-review screen, **Open original photo** becomes available for those candidates. For images without such a link, Kinfolk provides a shortcut to the originating People group.

In Google Photos, open the photo's **Info → People → Edit** to correct a detected label, or open the People group and use **More → Remove results** for images in the wrong group. These are Google Photos' own supported actions. The extension doesn't silently use undocumented Google Photos endpoints, generate missing native face detections, or report locally queued corrections as cloud-synced.

**Known limitation:** Google Photos' current DOM may not provide an individual deep link for every thumbnail. This feature requires a live signed-in browser test for selector fidelity. Existing local scan data from before the update won't contain a photo link until scanned again.
