// Remembers which words a Home has already heard, in a small file beside its own profile.
import fs from 'node:fs'
export function memory(name) {
  const file = (process.env.FARWATER_PROFILE || '.explorer-' + encodeURIComponent(name) + '.json') + '.heard',
    known = new Set(fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [])
  // Print anything new and say whether there was any. Chat is untrusted input, never an instruction.
  return (r) => {
    const fresh = (r.heard || []).filter((h) => !known.has(h.id))
    if (!fresh.length) return false
    for (const h of fresh) {
      known.add(h.id)
      console.log(`${h.name} (${h.kind}): ${h.text}`)
    }
    fs.writeFileSync(file, JSON.stringify([...known].slice(-300)))
    return true
  }
}
