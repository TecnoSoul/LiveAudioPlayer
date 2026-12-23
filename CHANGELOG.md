# Changelog

## Unreleased

### Added
- `packages/core`: framework-free live stream player with reconnection and one-at-a-time playback.
- `packages/web-component`: `<live-audio-player>` custom element.
- `wordpress/live-audio-player`: WordPress plugin 0.1.0 with the `[live_audio_player]` shortcode.
- Tests (`npm test`) and npm workspaces.

### Fixed
- Core and WordPress plugin 0.1.1: pausing from outside the page during a drop cancels the reconnection. Before, the radio came back by itself.

### Changed
- App: `@mediagrid/capacitor-native-audio` pinned to 2.2.0. The `^2.2.0` range had resolved to 2.3.x, which has a regression on Android.

## 1.0.1 — 2026-11-19

Cleanup and fixes on top of 1.0.0.

### Fixed
- Switching stations no longer leaves the player stuck in loading, and stale browser audio events no longer set errors on the new station.
- Native player listeners are no longer duplicated on every station change; the native module is awaited before use.
- `isPlaying` now reflects real playback events instead of being set unconditionally.
- Invalid `::deep` selector in `StationDetail.vue` (now `:deep`).

### Removed
- Placeholder stations (5–8) and placeholder social links.
- Unused/backup files: `MainLayout copy.vue`, `IndexPageOrig.vue`, `PageEjemplo.vue` (and its `/tunoticia` route), `RadioStationGrid.vue`, `EssentialLink.vue`, `icon.xcf`, Quasar demo logo.

### Changed
- `public/` is no longer gitignored so static assets can be tracked.
- `src-capacitor` aligned with the root project: Capacitor 7 and native-audio 2.x.
- README rewritten.

## 1.0.0 — 2026-11-19

First stable release.

### Added
- Multi-station live audio player with station detail pages and persistent mini player.
- Native Android playback with notification and background audio; HTML5 fallback in browsers.
