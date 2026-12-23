// Shared by the tools: run one explore.mjs action for an explorer and return the parsed response.
// Each explorer keeps its own private profile (FARWATER_PROFILE or .explorer-NAME.json); see docs/AGENT-CLIENT.md.
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
const explore = fileURLToPath(new URL('../explore.mjs', import.meta.url))
export const act = (name, ...args) =>
  JSON.parse(execFileSync(process.execPath, [explore, name, ...args.map(String)], { env: process.env }).toString())
export function stepToward(name, from, dx, dz, side, stride = 12) {
  // Walk up to 12 m toward (dx, dz). If a trunk is in the way, sidestep 3 m and alternate sides.
  const d = Math.hypot(dx, dz), s = Math.min(stride, d)
  let r = act(name, 'walk', (dx / d) * s, -(dz / d) * s)
  if (r.result === 'Trunk in path' || r.result === 'Wall in path') r = act(name, 'walk', (-dz / d) * 3 * side, -(dx / d) * 3 * side)
  return r
}
