# Roadmap

Agreed ideas that are not scheduled yet.

## Persistent player for WordPress

Keep the radio playing while the visitor moves around the site. Today it stops, because every WordPress page is a new document. Postponed on 2026-12-23.

**Chosen approach: a fixed bar, plus navigation inside an iframe while something plays.**

1. With nothing playing, the site navigates as usual.
2. On play, a fixed bar appears at the bottom with the station, its state and a stop button.
3. While playing, internal links open in a full-size, same-origin iframe. The original page stays behind it and keeps the audio. The address bar follows the iframe.
4. A play inside the iframe is handed to the bar, so only one stream sounds.

To solve: Back button, external links and new tabs, page title, forms, excluded paths (`wp-admin`, login), and when to leave the iframe after stopping. It should be opt-in from the plugin.

Requires the server to allow same-origin framing (`X-Frame-Options: SAMEORIGIN` or none). A full reload still stops the audio. To be tested with Elementor and on iPhone before release.

Discarded:

| Option | Why |
| --- | --- |
| Bar that resumes on each page | A gap of a few seconds on every page, and Safari may block autoplay |
| Pop-up window | Awkward, above all on phones |
| SPA-like navigation (Turbo, Swup) | Elementor widgets, CSS and forms must be restarted on every page |

## App

- **Web:** replace the browser playback in `src/stores/radio.js` with `packages/core`, to gain reconnection.
- **Android:** the native plugin does not reconnect after a drop. Move to a patched fork that retries inside the audio service and reports `buffering` and `error`.
- **Capacitor setup:** the root and `src-capacitor/` both declare the native dependencies. Keep one.
