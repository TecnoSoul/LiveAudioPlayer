# TecnoSoul Live Audio Player

Multi live-audio-stream player app (`ar.com.tecnosoul.audioplayer`), built with Quasar (Vue 3 + Vite), Pinia and Capacitor. Runs as a web app (SPA) and as an Android app with native background playback.

**Current release: 1.0.1** — see [CHANGELOG.md](CHANGELOG.md).

## Features

- List of live radio stations with a detail page per station.
- Persistent mini player (play / pause) available across all pages.
- Native playback on Android (`@mediagrid/capacitor-native-audio`) with notification controls and background audio.
- HTML5 `Audio` fallback when running in a browser.
- Spanish UI, with "Nosotros" and "Contacto" pages.

## Stack

| Layer | Tech |
| --- | --- |
| UI | Quasar 2, Vue 3 |
| State | Pinia (`src/stores/radio.js`) |
| Native | Capacitor 7 (Android) |
| Build | `@quasar/app-vite` |

## Getting started

Requires Node 16, 18 or 20.

```bash
npm install
npm run dev        # dev server with hot reload
npm run lint
npm run format
npm run build      # SPA output in dist/spa
```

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

Stations are defined in the `stations` array in [src/stores/radio.js](src/stores/radio.js):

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

## Android (Capacitor)

```bash
npm run build
npx cap add android      # first time only (android/ is gitignored)
npx cap sync android
npx cap open android
```

## Playback architecture

`radio.js` picks the engine at runtime with `Capacitor.isNativePlatform()`:

- **Native**: the plugin is lazy-loaded; one player instance (`audioId: "radioStream"`) is destroyed and recreated on every station change. State follows plugin events (`onPlaybackStatusChange`, `onAudioReady`).
- **Browser**: one `Audio` element per station; the previous one is released on switch and its events are ignored.

## Reusable player

Besides the app, this repo holds the player as reusable pieces:

| Path | What it is |
| --- | --- |
| `packages/core` | Framework-free `LivePlayer`: one stream at a time (page and tabs), unlimited reconnection with backoff, stall detection |
| `packages/web-component` | `<live-audio-player>` custom element built on the core |
| `wordpress/live-audio-player` | WordPress plugin: a shortcode around the custom element |

The app still uses its own `radio.js`; moving its browser playback to `packages/core` is the next step.

```bash
npm test           # Node 20+
npm run build:wp   # regenerates wordpress/live-audio-player/assets/live-audio-player.js
npm run pack:wp    # same, plus an installable dist/live-audio-player.zip
```

The generated asset is committed: run `build:wp` after changing `packages/`.

### WordPress

Install the zip from Plugins → Add New → Upload, then use one shortcode per station (in Elementor, a Shortcode widget):

```
[live_audio_player stream_url="https://host:port/mount" station_name="My Radio"]
```

| Attribute | |
| --- | --- |
| `stream_url` | Required. Use `https`: browsers block `http` audio on secure pages |
| `station_name` | Name shown and read by screen readers |
| `station_image` | Logo URL |
| `accent_color` | Any CSS color. Default `#4c365a` |
| `theme` | `light` (default) or `dark` |

MediaCP streams (`/stream/<slug>`) also show the current track.

The stream URL is visible in the page source: do not use the shortcode for private or premium streams.

### Known limits

- Chrome on Android does not reconnect while the screen is off. Unattended playback on a phone needs a native app.
- A stream that fails from the first play is retried 3 times and then shows an error. Once it has sounded, it is retried until stopped.

### Testing with a fake live stream

An MP3 with a Xing/Info header looks finite to the browser. Strip it before serving the file in a loop:

```bash
ffmpeg -i in.mp3 -write_xing 0 -id3v2_version 0 -map_metadata -1 out.mp3
```

### Any other site

```html
<script src="live-audio-player.js" defer></script>
<live-audio-player stream-url="https://host:port/mount" station-name="My Radio"></live-audio-player>
```

## License

The app is GPL-3.0, see [LICENSE](LICENSE). `packages/` and `wordpress/live-audio-player/` are MIT, see the `LICENSE` file in each one.
