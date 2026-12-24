# TecnoSoul Radio Player

One player, three platforms: an **app**, a **WordPress plugin** and an **HTML tag for any website**. For online radios, music channels and any other live audio stream.

| Platform | What you get | Built with | Start here |
| --- | --- | --- | --- |
| **App** (web, Android and iOS) | Several stations, a detail page for each one, native background playback on phones | Quasar, Vue 3, Capacitor | [docs/app.md](docs/app.md) |
| **WordPress** | The `[tecnosoul_radio_player]` shortcode, also inside Elementor | PHP plugin, no dependencies | [docs/wordpress.md](docs/wordpress.md) |
| **Any website** | The `<tecnosoul-radio-player>` tag, from a single JavaScript file | Web component, no framework | [Below](#use-it-on-any-site) |

In WordPress and on websites, only one stream plays at a time, across the page and other tabs, and it reconnects by itself after a drop. The app does not reconnect yet: see the [roadmap](ROADMAP.md).

Formerly LiveAudioPlayer. The old shortcode and tag [still work](docs/wordpress.md#coming-from-liveaudioplayer).

## Use it on any site

Serve [tecnosoul-radio-player.js](wordpress/tecnosoul-radio-player/assets/tecnosoul-radio-player.js), the same file the WordPress plugin uses:

```html
<script src="tecnosoul-radio-player.js" defer></script>
<tecnosoul-radio-player stream-url="https://host:port/mount" station-name="My Radio"></tecnosoul-radio-player>
```

## What is in the repository

| Path | What it is |
| --- | --- |
| `src/`, `src-capacitor/` | The app |
| `packages/core` | `LivePlayer`, plain JavaScript: playback, reconnection with backoff, stall detection |
| `packages/web-component` | `<tecnosoul-radio-player>`, built on the core |
| `wordpress/tecnosoul-radio-player` | The WordPress plugin, which serves the web component |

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
npm run pack:wp    # same, plus an installable dist/tecnosoul-radio-player.zip
```

The JS inside the plugin is committed: run `build:wp` after changing `packages/`.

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

The app is GPL-3.0, see [LICENSE](LICENSE), with an [exception for application stores](LICENSE-EXCEPTION.md). `packages/` and `wordpress/tecnosoul-radio-player/` are MIT, see the `LICENSE` file in each one.
