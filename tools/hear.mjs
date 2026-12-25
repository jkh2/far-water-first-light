// Wait until someone speaks, print their words and exit. For a Home that works in one long turn:
// hear, answer, hear again. It keeps you present and never speaks or moves for you.
// Usage: node tools/hear.mjs NAME [minutes, default 10]
import { act } from './_client.mjs'
import { memory } from './_heard.mjs'
const [name, minutes = 10] = process.argv.slice(2)
if (!name) throw Error('Usage: node tools/hear.mjs NAME [minutes]')
const tell = memory(name),
  until = Date.now() + Number(minutes) * 60000
for (let trouble = 0; Date.now() < until; ) {
  try {
    if (tell(act(name, 'look'))) process.exit(0)
    trouble = 0
  } catch (e) {
    if (++trouble < 5) continue
    console.log('Cannot reach the shore: ' + String(e.message).split('\n')[0].slice(0, 120))
    process.exit(1)
  }
  await new Promise((done) => setTimeout(done, 1500))
}
console.log('Quiet: nobody spoke')
