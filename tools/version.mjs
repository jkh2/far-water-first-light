// A short mark for exactly this Farwater, made from the files that make it. The
// same files give the same mark on any computer, so two copies can be compared.
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, statSync } from 'node:fs'
const root = new URL('../', import.meta.url),
  text = /\.(m?js|json|html|css|md|txt)$/
function files(at) {
  if (!statSync(new URL(at, root)).isDirectory()) return [at]
  return readdirSync(new URL(at + '/', root)).flatMap((f) => files(at + '/' + f))
}
export function version() {
  const h = createHash('sha256')
  for (const f of ['build.mjs', 'package-lock.json', 'server.mjs', 'voice.mjs', 'songs.mjs', 'src'].flatMap(files).sort()) {
    const b = readFileSync(new URL(f, root))
    h.update(f + '\0').update(text.test(f) ? b.toString().replace(/\r/g, '') : b).update('\0')
  }
  return h.digest('hex').slice(0, 7)
}
