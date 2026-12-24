import { LivePlayer } from '@tecnosoul/radio-player-core'
import { watchNowPlaying } from './now-playing.js'
import { styles } from './styles.js'

const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'
const ICON_STOP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h12v12H6z"/></svg>'
const SPINNER = '<span class="spinner"></span>'

const STATUS = {
  idle: 'Detenido',
  loading: 'Conectando…',
  playing: 'En vivo',
  reconnecting: 'Reconectando…',
  error: 'No se pudo conectar',
}
const LONG_OUTAGE_STATUS = 'Sin conexión. Seguimos intentando…'
const LONG_OUTAGE_ATTEMPTS = 6

function httpUrl(value) {
  try {
    const { protocol, href } = new URL(value)
    return protocol === 'http:' || protocol === 'https:' ? href : ''
  } catch {
    return ''
  }
}

/**
 * <tecnosoul-radio-player stream-url="…" station-name="…" station-image="…"
 *                    accent-color="#4c365a" theme="light|dark">
 */
export class RadioPlayerElement extends HTMLElement {
  static observedAttributes = ['stream-url', 'station-name', 'station-image', 'accent-color']

  #player = new LivePlayer()
  #parts
  #stopNowPlaying = null

  constructor() {
    super()
    const root = this.attachShadow({ mode: 'open' })
    root.innerHTML = `<style>${styles}</style>
      <div class="player" part="player">
        <div class="thumb" hidden><img alt=""></div>
        <div class="info">
          <div class="name"></div>
          <div class="status" role="status"></div>
          <div class="track"></div>
        </div>
        <button type="button" part="button"></button>
      </div>`
    this.#parts = Object.fromEntries(
      ['.thumb', 'img', '.name', '.status', '.track', 'button'].map((selector) => [
        selector.replace('.', ''),
        root.querySelector(selector),
      ])
    )
    this.#parts.img.addEventListener('error', () => (this.#parts.thumb.hidden = true))
    this.#parts.button.addEventListener('click', () => this.toggle())
    this.#player.addEventListener('change', () => this.#renderState())
    this.#renderState()
  }

  disconnectedCallback() {
    this.#player.stop()
  }

  attributeChangedCallback(name, previous, value) {
    if (previous === value) return
    if (name === 'stream-url' && this.#player.active) this.#player.stop()
    if (name === 'station-name') this.#renderState()
    if (name === 'station-image') this.#showImage(value)
    if (name === 'accent-color') this.style.setProperty('--lap-accent', value)
  }

  toggle() {
    this.#player.toggle(httpUrl(this.getAttribute('stream-url')))
  }

  #showImage(value) {
    const { thumb, img } = this.#parts
    const url = httpUrl(value)
    if (img.getAttribute('src') === url) return
    thumb.hidden = !url
    if (url) img.src = url
    else img.removeAttribute('src')
  }

  #renderState() {
    const { name, status, button } = this.#parts
    const { state, active, attempts } = this.#player
    const station = this.getAttribute('station-name') || 'Radio'

    name.textContent = station
    status.textContent =
      state === 'reconnecting' && attempts >= LONG_OUTAGE_ATTEMPTS
        ? LONG_OUTAGE_STATUS
        : STATUS[state]
    status.classList.toggle('live', state === 'playing')
    button.innerHTML = state === 'playing' ? ICON_STOP : active ? SPINNER : ICON_PLAY
    button.setAttribute('aria-label', `${active ? 'Detener' : 'Reproducir'} ${station}`)

    if (active && !this.#stopNowPlaying) {
      this.#stopNowPlaying = watchNowPlaying(this.#player.url, ({ track, cover }) => {
        this.#parts.track.textContent = track
        if (httpUrl(cover)) this.#showImage(cover)
      })
    } else if (!active && this.#stopNowPlaying) {
      this.#stopNowPlaying()
      this.#stopNowPlaying = null
      this.#parts.track.textContent = ''
      this.#showImage(this.getAttribute('station-image'))
    }
  }
}
