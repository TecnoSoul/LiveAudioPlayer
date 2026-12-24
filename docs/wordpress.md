# WordPress plugin

Build the zip with `npm run pack:wp` (it lands in `dist/tecnosoul-radio-player.zip`), install it from Plugins → Add New → Upload, then use one shortcode per station (in Elementor, a Shortcode widget):

```
[tecnosoul_radio_player stream_url="https://host:port/mount" station_name="My Radio"]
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

## Known limits

- Chrome on Android does not reconnect while the screen is off. Unattended playback on a phone needs a native app.
- A stream that fails from the first play is retried 3 times and then shows an error. Once it has sounded, it is retried until stopped.

## Coming from LiveAudioPlayer

The plugin was called LiveAudioPlayer up to 2.0.0. WordPress sees this one as a different plugin: install and activate it, then deactivate and delete the old one. `[live_audio_player]` and `<live-audio-player>` still work, so existing pages need no changes.
