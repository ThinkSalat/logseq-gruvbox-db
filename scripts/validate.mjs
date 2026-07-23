import { access, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const requiredFiles = [
  'LICENSE',
  'README.md',
  'icon.svg',
  'main.css',
  'package.json',
  'integrations/logseq-tabs/README.md',
  'integrations/logseq-tabs/apply-tabs-bridge.ps1',
  'integrations/logseq-tabs/gruvbox-tabs.css',
  'docs/screenshots/gruvbox-db-dark.png',
  'docs/screenshots/gruvbox-db-light.png',
]

for (const file of requiredFiles) {
  await access(join(root, file))
}

const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'))
const css = await readFile(join(root, 'main.css'), 'utf8')
const iconSvg = await readFile(join(root, 'icon.svg'), 'utf8')
const tabsCss = await readFile(
  join(root, 'integrations/logseq-tabs/gruvbox-tabs.css'),
  'utf8',
)

function assert(condition, message) {
  if (!condition) {
    throw new Error(message)
  }
}

assert(pkg.name === 'logseq-gruvbox-db', 'Unexpected package name')
assert(pkg.logseq?.id === 'logseq-gruvbox-db', 'Unexpected Logseq plugin ID')
assert(pkg.author === 'Shawn Salat', 'Unexpected package author')
assert(pkg.license === 'MIT', 'The package must declare the MIT license')
assert(
  pkg.repository?.url ===
    'https://github.com/ThinkSalat/logseq-gruvbox-db.git',
  'Unexpected repository URL',
)
assert(
  /^\d+\.\d+\.\d+$/.test(pkg.version),
  'Version must be a plain semantic version',
)
assert(pkg.supportsDB === true, 'supportsDB must be true')
assert(pkg.supportsDBOnly === true, 'supportsDBOnly must be true')
assert(pkg.effect === false, 'The theme must remain effect-free')
assert(
  pkg.logseq?.unsupportedGraphType === 'file',
  'File graphs must be explicitly unsupported',
)
assert(
  iconSvg.includes('<rect width="128" height="128" fill="#1d2021"/>'),
  'The icon must have an opaque full-canvas background',
)
assert(
  !iconSvg.includes('<image') && !iconSvg.includes('data:image'),
  'The icon must remain a native vector without embedded raster images',
)

const themes = pkg.logseq?.themes
assert(Array.isArray(themes) && themes.length === 2, 'Expected two themes')
assert(
  themes.map((theme) => theme.mode).sort().join(',') === 'dark,light',
  'Expected one light and one dark registration',
)
assert(
  new Set(themes.map((theme) => theme.name)).size === 1,
  'Light and dark entries must share one display name',
)
assert(
  new Set(themes.map((theme) => theme.url)).size === 1 &&
    themes[0].url === './main.css',
  'Light and dark entries must share main.css',
)

const cssMarkers = [
  'html[data-theme="dark"]',
  'html[data-theme="light"]',
  '--ls-primary-background-color',
  '--lx-gray-01',
  '--rx-logseq-01',
  '--background',
  'a.tag[data-ref="border" i]',
]

for (const marker of cssMarkers) {
  assert(css.includes(marker), `main.css is missing marker: ${marker}`)
}

assert(!css.includes('data-uuid='), 'Border styling must not use a tag UUID')
assert(
  !css.includes('data-refs-self*='),
  'Border styling must not use substring tag matching',
)

assert(
  /\.editor-inner\s+\.uniline-block:is\(\.h1,\s*\.h2\),\s*\.ls-block\s+:is\(h1,\s*h2\)\s*\{[^}]*border-bottom-width:\s*0\s*!important;/s.test(css),
  'H1/H2 block headings must not have bottom borders',
)

assert(
  (css.match(/{/g) ?? []).length === (css.match(/}/g) ?? []).length,
  'main.css has unbalanced braces',
)

for (const marker of ['main.dark', 'main.light', '.logseq-tab']) {
  assert(tabsCss.includes(marker), `Tabs CSS is missing marker: ${marker}`)
}

console.log(
  `Validated ${pkg.name} ${pkg.version}: adaptive DB theme, exact #Border selector, and experimental Tabs bridge.`,
)
