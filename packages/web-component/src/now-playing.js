// "Now playing" for MediaCP streams: https://host:port/stream/<slug> publishes
// its metadata at /json/stream/<slug>. Any other URL has no metadata.

const POLL_INTERVAL_MS = 15_000

export function metadataUrl(streamUrl) {
  try {
    const url = new URL(streamUrl)
    const match = url.pathname.match(/^\/stream\/(.+)$/)
    return match ? `${url.origin}/json/stream/${match[1]}` : null
  } catch {
    return null
  }
}

/** Polls until the returned function is called. */
export function watchNowPlaying(streamUrl, onUpdate) {
  const url = metadataUrl(streamUrl)
  if (!url) return () => {}

  let stopped = false
  let timer = null

  async function poll() {
    try {
      const response = await fetch(url)
      const data = response.ok ? await response.json() : null
      if (data && !stopped) onUpdate({ track: data.nowplaying || '', cover: data.coverart || '' })
    } catch {
      // Metadata is optional: playback goes on without it
    }
    if (!stopped) timer = setTimeout(poll, POLL_INTERVAL_MS)
  }
  poll()

  return () => {
    stopped = true
    clearTimeout(timer)
  }
}
