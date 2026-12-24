// Only one player sounds at a time: within the page through a shared Set, and
// across tabs (or other copies of this bundle) through a BroadcastChannel.

const CHANNEL_NAME = 'tecnosoul-radio-player'
const active = new Set()
let channel = null

function stopAllExcept(current) {
  for (const player of [...active]) {
    if (player !== current) player.stop()
  }
}

function getChannel() {
  if (!channel && typeof BroadcastChannel === 'function') {
    channel = new BroadcastChannel(CHANNEL_NAME)
    channel.onmessage = (event) => {
      if (event.data?.type === 'play') stopAllExcept(null)
    }
    channel.unref?.() // Node only: do not keep the process alive
  }
  return channel
}

/** `player` is about to play: stop every other one. */
export function claim(player) {
  stopAllExcept(player)
  active.add(player)
  getChannel()?.postMessage({ type: 'play' })
}

export function release(player) {
  active.delete(player)
}
