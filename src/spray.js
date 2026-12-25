// "We will need bear spray lol." James, on Christmas Peak. It hurts nobody. It
// only makes them leave. Any orange supply box has another can.
export const puffs = 5
export function press(p) {
  const left = p.spray ?? puffs
  if (p.under) return ''
  if (left < 1) return ''
  p.spray = left - 1
  return left - 1 ? `Bear spray · ${left - 1} left` : 'That was the last of your spray · Orange supply boxes have more'
}
export const empty = 'Your spray is empty · Orange supply boxes have more'
