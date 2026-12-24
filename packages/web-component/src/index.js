import { RadioPlayerElement } from './element.js'

const define = (tag, element) => {
  if (!customElements.get(tag)) customElements.define(tag, element)
}

define('tecnosoul-radio-player', RadioPlayerElement)
// Name used up to 2.0.0. A class can only be registered once, hence the subclass.
define('live-audio-player', class extends RadioPlayerElement {})

export { RadioPlayerElement }
