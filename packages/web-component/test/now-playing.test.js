import { test } from 'node:test'
import assert from 'node:assert/strict'
import { metadataUrl } from '../src/now-playing.js'

test('only MediaCP stream URLs have metadata', () => {
  assert.equal(
    metadataUrl('https://example.com:2020/stream/radio'),
    'https://example.com:2020/json/stream/radio'
  )
  assert.equal(metadataUrl('https://example.com:8001/radio'), null)
  assert.equal(metadataUrl('not a url'), null)
})
