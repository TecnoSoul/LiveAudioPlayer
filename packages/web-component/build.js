// Bundles the element into the single file that the WordPress plugin serves.
import { build } from 'esbuild'
import { fileURLToPath } from 'node:url'

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url))

await build({
  entryPoints: [path('src/index.js')],
  outfile: path('../../wordpress/tecnosoul-radio-player/assets/tecnosoul-radio-player.js'),
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2020',
  charset: 'utf8',
  banner: {
    js: '/*! TecnoSoul Radio Player | MIT | Generated: edit packages/ in https://github.com/TecnoSoul/tecnosoul-radio-player */',
  },
})
