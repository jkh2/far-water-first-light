// Build an offline gift from the same models the game loads. No network or host.
import { build } from 'esbuild'
import { readFileSync, writeFileSync } from 'node:fs'
const standalone = await build({
  entryPoints: ['tools/avatar-viewer.js'],
  bundle: true,
  format: 'iife',
  minify: true,
  write: false,
})
const html = readFileSync('tools/avatar-viewer.html', 'utf8').replace('</html>', '')
const models = ['Orion', 'James', 'Claude'].map((name) => {
  const base64 = readFileSync('src/' + name + '.glb').toString('base64')
  return '<script type="text/plain" id="' + name + '">' + base64 + '</script>'
})
const license = readFileSync('dist/three-license.txt', 'utf8')
const script = standalone.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
writeFileSync(
  'Orion-Viewer.html',
  [html, ...models, '<script>', script, '</script>', '<!--', license, '--></html>'].join('\n'),
)
