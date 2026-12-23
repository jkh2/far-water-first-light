export const settingsKey = 'farwater.preferences.1'
export function preferences(values = {}, high = true) {
  const number = (v, lo, hi, base) =>
    Number.isFinite(v) ? Math.max(lo, Math.min(v, hi)) : base
  return {
    fov: number(values?.fov, 45, 100, 62),
    sensitivity: number(values?.sensitivity, 20, 250, 100),
    resolution: number(values?.resolution, 50, 100, 100),
    invert: values?.invert === true,
    high: typeof values?.high === 'boolean' ? values.high : high,
  }
}
export function lookDelta(dx, dy, settings) {
  const s = settings.sensitivity / 100
  return [-dx * 0.005 * s, dy * 0.004 * s * (settings.invert ? 1 : -1)]
}
