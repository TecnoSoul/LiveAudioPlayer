# Changelog

One version covers the app, the packages and the WordPress plugin.

## Unreleased

### Added
- App: `@capacitor/ios` and the steps to build for iOS.

### Changed
- Licensing: the app (GPL-3.0) now has an [exception](LICENSE-EXCEPTION.md) that allows distributing it through application stores. The MIT folders name TecnoSoul as copyright holder.

## 2.1.0 — 2026-12-24

### Changed
- The project is now called TecnoSoul Radio Player (formerly LiveAudioPlayer). The shortcode is `[tecnosoul_radio_player]` and the tag is `<tecnosoul-radio-player>`. The old ones still work.
- WordPress: the plugin folder changed, so WordPress sees a new plugin. Install it and delete the old one; the shortcodes on your pages keep working.
- App: the Android `appId` is now the placeholder `com.example.radioplayer`. Set your own before publishing.
- README organized by platform: app, WordPress and any website.

## 2.0.0 — 2026-12-23

New direction: from a single Quasar app to a live stream player that can be reused in other projects. The app is now one of its forms, next to a framework-free core, a custom element and a WordPress plugin. Nothing changes for people who use the app.

### Added
- `packages/core`: framework-free live stream player with reconnection and one-at-a-time playback.
- `packages/web-component`: `<live-audio-player>` custom element.
- `wordpress/live-audio-player`: WordPress plugin with the `[live_audio_player]` shortcode. Replaces the 0.1.x test builds.
- Tests (`npm test`), npm workspaces and `npm run set-version`.
- `ROADMAP.md` and `docs/`.

### Changed
- Development requires Node 22 or 24. Node 16, 18 and 20 are past their end of life.
- App: `@mediagrid/capacitor-native-audio` pinned to 2.2.0. The `^2.2.0` range had resolved to 2.3.x, which has a regression on Android.
- README split: app and WordPress docs moved to `docs/`.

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
