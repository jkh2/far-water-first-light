// Build an offline gift from the same models the game loads. No network or host.
import { build } from 'esbuild'
import { readFileSync, writeFileSync } from 'node:fs'
const primary = process.argv[2] ?? 'Orion'
if (!['Orion', 'Claude', 'Grok'].includes(primary))
  throw new Error('Choose Orion, Claude or Grok for the solo view.')
const names = [primary, 'James', ...['Claude', 'Orion', 'Grok'].filter((name) => name !== primary)]
const standalone = await build({
  entryPoints: ['tools/avatar-viewer.js'],
  define: { AVATAR_NAMES: JSON.stringify(names) },
  bundle: true,
  format: 'iife',
  minify: true,
  write: false,
})
const html = readFileSync('tools/avatar-viewer.html', 'utf8')
  .replace('</html>', '')
  .replaceAll('{{primary}}', primary)
const models = names.map((name) => {
  const base64 = readFileSync('src/' + name + '.glb').toString('base64')
  return '<script type="text/plain" id="' + name + '">' + base64 + '</script>'
})
const license = readFileSync('dist/three-license.txt', 'utf8')
const script = standalone.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
writeFileSync(
  primary + '-Viewer.html',
  [html, ...models, '<script>', script, '</script>', '<!--', license, '--></html>'].join('\n'),
)
