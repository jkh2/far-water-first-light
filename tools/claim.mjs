// Write a copyright line inside a .glb, where it travels with the file.
//   node tools/claim.mjs FILE "WORDS"
import { readFileSync, writeFileSync } from 'node:fs'
export function claim(glb, words) {
  const size = glb.readUInt32LE(12),
    json = JSON.parse(glb.subarray(20, 20 + size)),
    rest = glb.subarray(20 + size)
  json.asset.copyright = words
  let text = Buffer.from(JSON.stringify(json))
  text = Buffer.concat([text, Buffer.alloc((4 - (text.length % 4)) % 4, ' ')])
  const head = Buffer.from(glb.subarray(0, 20))
  head.writeUInt32LE(20 + text.length + rest.length, 8)
  head.writeUInt32LE(text.length, 12)
  return Buffer.concat([head, text, rest])
}
const [, me, file, words] = process.argv
if (me?.endsWith('claim.mjs') && words) writeFileSync(file, claim(readFileSync(file), words))
