# Development progress

## 2026-12-05 — Day 3

- Day 1: source inventory and local startup instructions committed on Day 2 branch; runtime startup still unverified; CDN versions remain unpinned.
- Day 2: optional local model path and missing-model error handling committed; no licensed trained weights or dataset verified or shipped.
- Day 3: camera start/stop, duplicate-start guard, generation-based stale-result rejection, explicit permission/device errors, track shutdown, pagehide cleanup, and inference error recovery. Native video capture renders mirrored, square-cropped frames into the existing prediction canvas.
- Validation: 12 static source presence checks passed after fetching the committed HTML. These are not runtime tests. Browser, camera, model compatibility, memory disposal, and speech tests remain pending.

## Manual acceptance tests (not yet run)

1. Serve via localhost or HTTPS; with an authorized model, allow permission and confirm preview and prediction.
2. Deny permission; verify readable error and retry availability.
3. Test missing/busy camera and insecure origin.
4. Click Start repeatedly; confirm only one stream and prediction loop.
5. Stop during model loading, camera permission prompt, active inference, and after camera disconnect; verify no stale speech/results and all acquired tracks stop. A pending native permission dialog may need dismissal before restart becomes available.
6. Restart after stop and navigate away; verify camera indicator turns off.
7. Test missing default model, authorized local model, and custom URL separately.

## Next: Day 4

Review pending changes and test with authorized model; prepare GitHub Pages deployment without enabling or claiming production availability until verified. Do not merge unreviewed changes.

## 2026-12-06 — Day 4

- Prepared a Pages Actions workflow on a branch based on Day 3; deploy job restricted to main, least-privilege job permissions, staged static artifact.
- Added administrator activation instructions and acceptance checklist. Pages settings endpoint is unavailable through the connector; actual site status and deployment are unverified.
- No trained model shipped; CDN pinning and physical camera tests remain pending. Do not merge unreviewed changes.
- Day 5: improve responsive layout, keyboard access, labels, focus visibility and live status announcements; preserve camera lifecycle.

## 2026-12-07 — Day 5

- Responsive border-box layout, fluid preview, stacked mobile controls, 44px minimum control height, visible keyboard focus, explicit input label and help, main landmark, and named preview canvas.
- Separate polite live region announces lifecycle messages and changed recognized labels rather than per-frame confidence. Existing camera lifecycle retained.
- Verified 12/12 static source presence checks against committed HTML. No browser, screen-reader, physical device, or camera runtime tests performed; no WCAG conformance claim.
- Acceptance checks pending: 320/375/768px widths and 200% zoom without horizontal overflow; keyboard Tab/Enter/Space; focus visibility and disabled controls; NVDA/VoiceOver label and status announcements; camera start/stop regression with authorized model. Check rapid alternating labels for announcement overload.
- PRs #1 and #2 remain open; Pages activation, licensed weights, CDN pinning and runtime checks remain pending.
- Day 6: externalize all UI/status strings and add Traditional Chinese/English switch, document language and accessible labels; preserve camera lifecycle and deployment artifact paths.

## 2026-12-08 — Day 6

- Added English / Traditional Chinese UI selector, localized static text, lifecycle and error messages, prediction prefixes, page title, document language and camera accessible label. Model labels and spoken content remain unchanged because their meaning is model-specific.
- Language switching preserves active camera session and current prediction; defaults to English on reload.
- Eight static source checks passed before first commit; fetched HTML inspected afterward. Browser and real camera tests not run. Verify switching during idle, loading, errors and active inference, keyboard and screen reader behavior, and unchanged model labels.
- Outstanding: authorized model weights, pinned dependencies, Pages activation, browser and physical device tests.
- Day 7: extract testable pure logic and add repeatable unit tests, including localization and prediction threshold.

## 2026-12-09 — Day 7

- Added eight Node built-in tests executing the actual inline script with browser stubs: controls, language switching/fallback, model paths, denied permission, duplicate start, track cleanup and prediction threshold.
- Test source fetched back from GitHub; eight test declarations confirmed. Runtime execution blocked by local DNS failure fetching repository files; no pass count claimed. Run `node --test tests/app.test.cjs` before merging.
- No application runtime or deployment changes. Outstanding licensed weights, pinned CDN dependencies, Pages activation and real browser/camera tests remain.
- Day 8: validate prediction inputs, reject ambiguous/invalid results and document confidence limitations; run Day 7 tests first.

## 2026-12-10 — Day 8

- Reject empty/malformed predictions and nonfinite or out-of-range scores; require score >= 0.85 and a provisional 0.10 lead over the runner-up. Show localized ambiguous/invalid status and suppress new speech triggers for rejected frames. Clear stale detection on invalid frames.
- Added four regression tests (12 total). Ten isolated assertions against the copied committed assessment helper passed under Node 22.16.0. Full repository suite remains unexecuted because git clone failed with DNS resolution error. No browser or real model accuracy test performed.
- Thresholds are heuristics, not validated accuracy. Existing queued speech may continue; Day 9 should address speech queue, user controls and language selection. Licensed weights, CDN pinning and Pages activation remain pending.

## 2026-12-11 — Day 9

- Added speech enable/disable, language selection, cancellation, global three-second cooldown and queue guards; five mocked speech tests added (17 total). Runtime suite not verified on Day 9. Real speech and model tests pending.

## 2026-12-12 — Day 10

- Opt-in local history with bilingual controls, accepted-label deduplication, 100-entry cap, deletion and storage-error handling; no images stored by history. Opt-in resets on reload; saved entries remain until cleared or disabled.
- Added five mocked history tests (22 total); runtime suite not yet verified. Browser storage and real camera tests pending. Day 9 progress and draft PR backfilled.
- Day 11: add CI, run full tests, pin dependencies and review security/privacy boundaries. Licensed model and Pages activation remain pending.

## 2026-12-13 — Day 11

- Added Node 22 CI on push and pull_request, read-only contents permission, no persisted checkout credentials and ten-minute timeout. Pinned CDN URLs to TensorFlow.js 4.22.0 and Teachable Machine Image 0.8.5; compatibility, availability and vulnerability status remain unverified. Version pinning is not integrity verification; action major tags are still mutable.
- Reviewed source: model labels and history rendered via textContent; camera requests audio:false; history opt-in. Remote model URL is not restricted to HTTPS, third-party scripts can access same-origin storage, and speech may use remote services. No comprehensive security guarantee.
- Node v22.16.0 available locally; git clone failed with DNS resolution error (exit 128), so the 22-test suite was not run locally. Draft PR #9 targets Day 10; no merge. Pages and licensed weights remain pending.
- Day 12: document contribution workflow, security reporting and issue/PR templates; inspect CI results and fix verified failures before release.

## 2026-12-14 — Day 12

- Verified Day 11 CI run 49053245255 job 150887012081 on commit 13edc2e: Node 22.23.5, 22 tests passed, 0 failed/skipped/cancelled. The runner warned about Node 20-based action versions and punycode deprecation; investigate action upgrades and SHA pinning before release.
- Added contribution and security reporting guides, bilingual issue and PR templates, README status and Chinese quick start. No runtime changes. Private vulnerability reporting availability not verified; templates require default-branch merge to become active.
- Licensed default model, real browser/device checks, Pages activation, dependency vulnerability and integrity review remain pending. No user feedback fabricated.
- Day 13: rerun CI on exact candidate commit, reproduce startup and browser checks where possible, collect only genuine feedback, fix verified defects, and document blocked checks. Do not merge unreviewed PRs.

## 2026-12-15 — Day 13

- Rechecked Day 12 CI run 49194207056, job 151336226067: Node 22.23.5, 22 passed, 0 failed/skipped, 142.78 ms. Node 20 action deprecation warning persists.
- Repository issue search returned no issues; no genuine user feedback obtained. Source review found restored history retained arbitrary extra properties and could persist them again. Normalize restored entries to label/time/confidence; add regression test (23 total, new test execution pending).
- Release gate: exact candidate CI must pass; verify authorized model provenance, CDN compatibility/integrity, HTTPS Pages deployment, physical camera permission/start/stop, speech and mobile accessibility, history opt-in/deletion, and genuine feedback. Real-device checks and model accuracy remain unverified. Do not claim stable release if gates remain unmet; document a preview candidate instead. No unreviewed merge.


## 2026-12-16 — Day 14

- Reviewed repository state: default branch is `main`; PRs #1–#11 are open drafts and unmerged. Changes are stacked across branches; the default branch does not contain the complete 14-day work. No open issues were returned by repository issue search.
- Verified the exact Day 13 candidate commit `716769e`: GitHub Actions run 49435511970 completed successfully; job 152171293906 ran `node --test tests/app.test.cjs` successfully. This candidate includes 23 tests, including the history-field normalization regression test.
- Added `CHANGELOG.md` describing the 14-day work as a development preview, with explicit validation boundaries and no stable-release claim.
- Added this Day 14 summary. No stable tag or production release created because no licensed default model is bundled, GitHub Pages deployment is unverified, and physical camera, mobile accessibility, real speech, model accuracy, CDN integrity/vulnerability and genuine user-feedback checks remain outstanding.
- Merge recommendation: review the stacked PR dependency chain and consolidate/test it before merging; do not merge drafts blindly. Day 14 closes the scheduled improvement plan as a preview candidate, not a verified stable release.
