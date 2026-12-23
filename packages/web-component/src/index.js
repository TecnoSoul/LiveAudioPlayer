import { LiveAudioPlayerElement } from './element.js'

if (!customElements.get('live-audio-player')) {
  customElements.define('live-audio-player', LiveAudioPlayerElement)
}

export { LiveAudioPlayerElement }
