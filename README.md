# TecnoSoul Live Audio Player

A player for live audio streams, in several forms: a web and Android app, a custom element for any site and a WordPress plugin.

| Path | What it is | Docs |
| --- | --- | --- |
| `src/`, `src-capacitor/` | The app (Quasar, Vue 3, Capacitor) | [docs/app.md](docs/app.md) |
| `packages/core` | `LivePlayer`, plain JavaScript: one stream at a time across the page and tabs, reconnection with backoff, stall detection | [Below](#use-it-on-any-site) |
| `packages/web-component` | `<live-audio-player>`, built on the core | [Below](#use-it-on-any-site) |
| `wordpress/live-audio-player` | Plugin with the `[live_audio_player]` shortcode | [docs/wordpress.md](docs/wordpress.md) |

What changed: [CHANGELOG.md](CHANGELOG.md). What comes next: [ROADMAP.md](ROADMAP.md). To collaborate: [CONTRIBUTING.md](CONTRIBUTING.md).

## Development

Requires Node 22 or 24. `.nvmrc` selects 24, which is supported until April 2028 (22 ends in April 2027).

```bash
nvm use
npm install
npm run dev        # the app, with hot reload
npm run build      # the app, output in dist/spa
npm test           # packages
npm run lint
npm run build:wp   # regenerates the JS that the WordPress plugin serves
npm run pack:wp    # same, plus an installable dist/live-audio-player.zip
```

The JS inside the plugin is committed: run `build:wp` after changing `packages/`.

## Use it on any site

Serve [live-audio-player.js](wordpress/live-audio-player/assets/live-audio-player.js), the same file the WordPress plugin uses:

```html
<script src="live-audio-player.js" defer></script>
<live-audio-player stream-url="https://host:port/mount" station-name="My Radio"></live-audio-player>
```

## Testing with a fake live stream

An MP3 with a Xing/Info header looks finite to the browser. Strip it before serving the file in a loop:

```bash
ffmpeg -i in.mp3 -write_xing 0 -id3v2_version 0 -map_metadata -1 out.mp3
```

## Versions

The app, the packages and the plugin share one version. To release:

1. `npm run set-version 2.1.0` updates every file that holds it.
2. Move the `Unreleased` notes in the changelog under the new version.
3. `npm run pack:wp`, merge, tag `v2.1.0` and attach the zip to the GitHub release.

## License

The app is GPL-3.0, see [LICENSE](LICENSE). `packages/` and `wordpress/live-audio-player/` are MIT, see the `LICENSE` file in each one.
