import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(`../../../${path}`, import.meta.url), 'utf8')

test('app, packages and WordPress plugin share one version', () => {
  const { version } = JSON.parse(read('package.json'))
  for (const path of ['src-capacitor', 'packages/core', 'packages/web-component']) {
    assert.equal(JSON.parse(read(`${path}/package.json`)).version, version, path)
  }
  const plugin = read('wordpress/tecnosoul-radio-player/tecnosoul-radio-player.php')
  assert.equal(plugin.match(/^ \* Version: (.*)$/m)[1], version)
  assert.equal(plugin.match(/TECNOSOUL_RADIO_PLAYER_VERSION = '([^']*)'/)[1], version)
})
