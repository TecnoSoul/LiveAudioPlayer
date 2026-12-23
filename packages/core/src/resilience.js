// Timings shared by every player built on this package.

export const RECONNECT_BASE_DELAY_MS = 1000
// 1, 2, 4, 8, 16, 30, 30… s
export const RECONNECT_MAX_DELAY_MS = 30_000
// While navigator.onLine is false we wait for `online`, but still retry now and
// then: some browsers and WebViews report the wrong status.
export const OFFLINE_RETRY_MS = 60_000
// Playback stopped advancing for this long: treat it as a dropped stream.
export const STALL_TIMEOUT_MS = 15_000
// A connection attempt that never reaches `playing` and never errors.
export const ATTEMPT_TIMEOUT_MS = 20_000
// A stream that never played (wrong URL, station off) is not retried forever.
export const MAX_FIRST_PLAY_RETRIES = 3

/** Delay before retry number `attempt` (1 = first). */
export function reconnectDelay(attempt, online = true) {
  if (!online) return OFFLINE_RETRY_MS
  const exponent = Math.max(0, attempt - 1)
  return Math.min(RECONNECT_BASE_DELAY_MS * 2 ** exponent, RECONNECT_MAX_DELAY_MS)
}
