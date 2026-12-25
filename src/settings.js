export const settingsKey = 'farwater.preferences.1'
// Each kind of sound has its own knob. James asked for this one.
export const sounds = { all: 'Everything', wind: 'Wind', streams: 'Water', animals: 'Animals', hearth: 'Fire', radio: 'Radio', music: 'Music', voices: 'Friends’ voices' }
// Wind, water and fire start low, so the animals and your friends come through.
// James set these by ear.
const quiet = { wind: 25, streams: 25, hearth: 25, music: 60 }
// Ears don't hear in straight lines, so half way down sounds about half as loud.
export const loudOf = (prefs, kind) => ((prefs.sound.all * prefs.sound[kind]) / 10000) ** 1.6
export function preferences(values = {}, high = true) {
  const number = (v, lo, hi, base) =>
    Number.isFinite(v) ? Math.max(lo, Math.min(v, hi)) : base
  return {
    fov: number(values?.fov, 45, 100, 62),
    sensitivity: number(values?.sensitivity, 20, 250, 100),
    resolution: number(values?.resolution, 50, 100, 100),
    sound: Object.fromEntries(Object.keys(sounds).map((k) => [k, number(values?.sound?.[k], 0, 150, quiet[k] ?? 100)])),
    invert: values?.invert === true,
    // Danger is opt-in. Until somebody has been asked and has chosen it, nothing
    // hunts them: the Oogles may look, but not touch.
    asked: values?.asked === true,
    gentle: !(values?.asked === true && values?.gentle === false),
    // Nor does the cold.
    hardy: values?.hardy === true,
    high: typeof values?.high === 'boolean' ? values.high : high,
  }
}
export function lookDelta(dx, dy, settings) {
  const s = settings.sensitivity / 100
  return [-dx * 0.005 * s, dy * 0.004 * s * (settings.invert ? 1 : -1)]
}

// High can use the full desktop viewport up to 1440p. Bound pixel count
// on 4K, portrait and ultrawide displays as well as the reflection pass.
export function renderRatio(w, h, dpr, soft, prefs) {
  const cap =
    prefs.high && !soft
      ? Math.min(2560 / w, Math.sqrt((2560 * 1440) / (w * h)))
      : (prefs.high ? 1640 : soft ? 808 : 980) / w
  return Math.min(dpr, cap, prefs.high ? 2 : 1) * (prefs.resolution / 100)
}
