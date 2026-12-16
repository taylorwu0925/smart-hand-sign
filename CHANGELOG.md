# Changelog

All notable changes to this project are documented here.

## 2026-12-16 — 14-day improvement preview

This is a development preview summary, not a stable production release. The changes below are present on the stacked development branches and are not all included in the default `main` branch.

### Added
- Camera lifecycle handling, explicit permission/device errors, cleanup and stale-result guards.
- Responsive layout, keyboard focus improvements, accessible labels and separate status announcements.
- English and Traditional Chinese interface strings.
- Node.js built-in tests and GitHub Actions CI.
- Prediction input validation, confidence threshold and provisional ambiguity margin.
- Speech controls, language selection, cancellation and cooldown.
- Opt-in local recognition history with a 100-entry cap, deletion controls and storage error handling.
- Contribution/security guidance and bilingual issue/PR templates.

### Changed
- Pin TensorFlow.js CDN URL to 4.22.0 and Teachable Machine Image CDN URL to 0.8.5.
- Normalize restored history records to only `label`, `time`, and `confidence`.

### Validation
- Exact Day 14 candidate commit: 23 automated tests passed in GitHub Actions (Node.js 22); see the workflow run linked from the Day 14 release PR.
- This mocked test suite does not validate physical cameras, real model accuracy, browser speech output, screen-reader behavior, or production deployment.
- No licensed default model or verified training dataset is bundled.
- GitHub Pages activation and real-device acceptance remain unverified.

### Release status
- **Preview only. No stable production release or version tag is declared.**
- Review and merge the stacked pull requests in dependency order only after manual acceptance checks. Do not merge directly based on CI alone.
