// James, on Christmas Peak at dawn: "We need to be able to carry some water in a
// flask." The first thing you carry. Any shore fills it, and it roughly doubles
// how far you can wander from one.
export const sips = 4,
  swallow = 30
export const fill = (p) => Object.assign(p, { thirst: 100, flask: sips })
// Returns what to say.
export function sip(p) {
  const left = p.flask ?? sips
  if (p.under) return 'Not down here'
  if (left < 1) return 'Your canteen is empty · Fill it at any water'
  if (p.thirst > 92) return 'You’re not thirsty yet'
  p.flask = left - 1
  p.thirst = Math.min(100, p.thirst + swallow)
  return p.flask ? `You drink from your canteen · ${p.flask} left` : 'You drink the last of your canteen'
}
