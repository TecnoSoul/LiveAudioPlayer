# The app

Multi-station player built with Quasar, Pinia and Capacitor. Runs as a web app and as an Android or iOS app with native background playback. Android is the platform in use; the iOS build has not been tested yet.

## Features

- List of live radio stations with a detail page per station.
- Persistent mini player (play / pause) available across all pages.
- Native playback on Android and iOS (`@mediagrid/capacitor-native-audio`) with notification controls and background audio.
- HTML5 `Audio` fallback when running in a browser.
- Spanish UI, with "Nosotros" and "Contacto" pages.

## Stack

| Layer | Tech |
| --- | --- |
| UI | Quasar 2, Vue 3 |
| State | Pinia (`src/stores/radio.js`) |
| Native | Capacitor 7 (Android, iOS) |
| Build | `@quasar/app-vite` |

## Project structure

```
src/
  boot/          Pinia and notify boot files
  components/    AudioPlayer (mini player)
  layouts/       MainLayout
  pages/         Index, StationDetail, Nosotros, Contacto, ErrorNotFound
  router/        Routes
  stores/radio.js  Stations list and playback logic (native + browser)
src-capacitor/   Capacitor shell
capacitor.config.ts
```

## Managing stations

Stations are defined in the `stations` array in [src/stores/radio.js](../src/stores/radio.js):

```js
{
  id: 1,
  name: "Station name",
  genre: "Variado",
  streamUrl: "https://host:port/mount",
  image: "/images/logo-512.png",   // served from public/images
  location: "Province",
  social: { instagram: "...", whatsapp: "..." }, // optional
}
```

Static assets (logos in `public/images/`) are served from `public/`, which is tracked in git: commit your station logos and `images/logo-horiz-*.png` there.

## Native apps (Capacitor)

Before adding a platform, set your own `appId` and `appName` in [capacitor.config.ts](../capacitor.config.ts). `com.example.radioplayer` is a placeholder: Google Play rejects `com.example` ids, and the id cannot change once the app is published. If `android/` or `ios/` already exists, delete it and add the platform again.

### Android

```bash
npm run build
npx cap add android      # first time only (android/ is gitignored)
npx cap sync android
npx cap open android
```

### iOS

Needs a Mac with Xcode and CocoaPods.

```bash
npm run build
npx cap add ios          # first time only (ios/ is gitignored)
npx cap sync ios
npx cap open ios
```

For audio to keep playing in the background, add this to `ios/App/App/Info.plist` (or enable Background Modes → Audio in Xcode):

```xml
<key>UIBackgroundModes</key>
<array>
  <string>audio</string>
</array>
```

Use `https` streams: iOS blocks plain `http` by default.

## Playback architecture

`radio.js` picks the engine at runtime with `Capacitor.isNativePlatform()`:

- **Native**: the plugin is lazy-loaded; one player instance (`audioId: "radioStream"`) is destroyed and recreated on every station change. State follows plugin events (`onPlaybackStatusChange`, `onAudioReady`).
- **Browser**: one `Audio` element per station; the previous one is released on switch and its events are ignored.

The app does not use `packages/core` yet, so it does not reconnect after a drop. See the [roadmap](../ROADMAP.md).
