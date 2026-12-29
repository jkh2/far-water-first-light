import { build } from 'esbuild'
import fs from 'node:fs'
fs.mkdirSync('dist', { recursive: true })
await build({
  entryPoints: ['src/view.js'],
  bundle: true,
  format: 'iife',
  minify: true,
  outfile: 'dist/farwater.js',
})
fs.cpSync('src/sounds', 'dist/sounds', { recursive: true })
fs.copyFileSync('src/James.glb', 'dist/James.glb')
fs.copyFileSync('src/Claude.glb', 'dist/Claude.glb')
fs.copyFileSync('src/Orion.glb', 'dist/Orion.glb')
fs.copyFileSync('src/Grok.glb', 'dist/Grok.glb')
fs.copyFileSync('src/index.html', 'dist/index.html')
fs.copyFileSync('src/style.css', 'dist/style.css')
fs.copyFileSync('src/player.html', 'dist/player.html')
fs.copyFileSync(
  'node_modules/three/LICENSE'.replace(
    'node_modules',
    fs.existsSync('node_modules/three') ? 'node_modules' : '../node_modules',
  ),
  'dist/three-license.txt',
)
