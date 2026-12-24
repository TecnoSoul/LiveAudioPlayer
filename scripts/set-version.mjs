// One version for the whole repo: app, packages and WordPress plugin.
// Usage: npm run set-version 2.1.0
import { readFileSync, writeFileSync } from 'node:fs'
import { execSync } from 'node:child_process'

const version = process.argv[2]
if (!/^\d+\.\d+\.\d+$/.test(version ?? '')) {
  console.error('Usage: npm run set-version <major.minor.patch>')
  process.exit(1)
}

const root = new URL('../', import.meta.url)
const edit = (path, change) => {
  const file = new URL(path, root)
  writeFileSync(file, change(readFileSync(file, 'utf8')))
}

for (const path of [
  'package.json',
  'src-capacitor/package.json',
  'packages/core/package.json',
  'packages/web-component/package.json',
]) {
  edit(path, (text) => {
    const pkg = JSON.parse(text)
    pkg.version = version
    if (pkg.dependencies?.['@tecnosoul/radio-player-core']) {
      pkg.dependencies['@tecnosoul/radio-player-core'] = version
    }
    return JSON.stringify(pkg, null, 2) + '\n'
  })
}

edit('wordpress/tecnosoul-radio-player/tecnosoul-radio-player.php', (text) =>
  text
    .replace(/^( \* Version: ).*$/m, `$1${version}`)
    .replace(/(TECNOSOUL_RADIO_PLAYER_VERSION = ')[^']*/, `$1${version}`)
)

for (const cwd of [root, new URL('src-capacitor/', root)]) {
  execSync('npm install --package-lock-only --ignore-scripts --no-audit --no-fund', {
    cwd,
    stdio: 'inherit',
  })
}
