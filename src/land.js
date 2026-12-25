// World seed 947. All terrain queries use global metres, including those on the agent host.
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
  mix = (a, b, f) => a + (b - a) * f
const smooth = (t) => t * t * (3 - 2 * t)
export const ramp = (a, b, x) => smooth(clamp((x - a) / (b - a)))
export function hash(x, y) {
  let n = Math.imul(x, 1597334677) ^ Math.imul(y, 3812015801) ^ 947
  n = Math.imul(n ^ (n >>> 16), 0x7feb352d)
  n = Math.imul(n ^ (n >>> 15), 0x846ca68b)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}
export function noise(x, y) {
  let i = Math.floor(x),
    j = Math.floor(y),
    a = smooth(x - i),
    b = smooth(y - j)
  return mix(
    mix(hash(i, j), hash(i + 1, j), a),
    mix(hash(i, j + 1), hash(i + 1, j + 1), a),
    b,
  )
}
export const creek = (z) =>
  46 + Math.sin(z * 0.049) * 11 + Math.sin(z * 0.017) * 28
function ridge(x, z) {
  return 1 - Math.abs(noise(x, z) * 2 - 1)
}
export function height(x, z) {
  const X = x + noise(z * 0.005, x * 0.005) * 80 - 40,
    Z = z + noise(x * 0.006, z * 0.006) * 60 - 30
  let d = Math.sqrt(x * x * 0.68 + (z + 155) ** 2)
  const shore =
    d -
    142 +
    26 * (noise(x * 0.012, z * 0.012) - 0.5) +
    6 * (noise(x * 0.04, z * 0.04) - 0.5)
  const n = noise(x * 0.009, z * 0.009),
    m = noise(z * 0.028, x * 0.028),
    f = noise(x * 0.106, z * 0.106)
  let base =
    shore * 0.218 +
    (n - 0.5) * ramp(0, 55, shore) * 18 +
    1.7 * (m - 0.5) +
    0.44 * (f - 0.5)
  const outside = noise(X * 0.0022, Z * 0.0022 + 31)
  let hill =
    6 +
    (outside - 0.29) * 120 +
    20 * (n - 0.5) +
    4 * (m - 0.5) +
    0.6 * (f - 0.5)
  const a = ridge(X * 0.0027 + 1, Z * 0.0027),
    b = ridge(X * 0.0067, Z * 0.0067),
    c = ridge(X * 0.017, Z * 0.017)

  const peak = Math.max(
    0,
    1 - Math.hypot(X + 114, (Z + 633) * 1.05) / 278,
    0.82 - Math.hypot(X + 232, Z + 588) / 235,
    0.73 - Math.hypot(X - 25, Z + 575) / 206,
    0.69 - Math.hypot(X - 132, Z + 685) / 211,
    0.91 - Math.hypot(X - 387, Z + 479) / 300,
    0.88 - Math.hypot(X + 496, Z + 324) / 295,
    0.76 - Math.hypot(X - 403, Z - 168) / 300,
  )
  let mask = Math.max(
    peak,
    ramp(0.48, 0.9, noise(Z * 0.0015, X * 0.0015)) * ramp(330, 780, d) * 0.84,
  )
  let high =
    mask *
    (138 +
      150 * a +
      87 * b +
      53 * c +
      28 * ridge(X * 0.052, Z * 0.052) +
      5 * ridge(x * 0.12, z * 0.12))
  let h = mix(base, hill, ramp(186, 330, d)) + high * 0.91
  let belt = ramp(160, 258, d) * (1 - ramp(254, 370, d))
  h += belt * (20 + 19 * n + 14 * m + 4 * f) * (1 - ramp(-120, 0, z))
  h += mask * 23 * (ridge((x + n * 24) * 0.07, z * 0.014) - 0.45)
  if (z < -245 && z > -500)
    h +=
      ramp(-245, -332, z) *
      (1 - ramp(-330, -500, z)) *
      (10 + 32 * ridge(X * 0.007, Z * 0.004))
  if (z > -90 && z < 450) {
    const u = Math.abs(x - creek(z)) + (m - 0.5) * 3
    h = mix(
      h,
      Math.min(h, -1.12 + 0.3 * u + 0.008 * u * u + 0.4 * (f - 0.5)),
      (1 - ramp(310, 450, z)) * ramp(-90, -26, z) * (1 - ramp(14, 42, u)),
    )
  }
  return h
}
export const wet = (x, z) => height(x, z) < 0.68
export function biome(x, z) {
  let h = height(x, z)
  return h > 150
    ? 'High snowfields'
    : h > 82
      ? 'Alpine ridge'
      : h < 0
        ? 'Open water'
        : h < 2
          ? 'Water’s edge'
          : noise(x * 0.008 + 31, z * 0.008) > 0.54
            ? 'Fir forest'
            : x > 180
              ? 'Golden steppe'
              : 'Wildflower meadow'
}
export const points = [
  ['First Light', 0, 0, 0],
  ['Willow Run', 63, 70, -0.42],
  ['West Bluff', -212, -106, 1.23],
  ['Crown Peak', -93, -625, 3.15],
  ['Sunlit Pass', 336, -318, -1.15],
  ['South Wood', -75, 185, 0],
  ['Loch Sentinel', -117, 129, 1.93],
]
// The long lake southwest of First Light: two broad basins and the water that
// joins them. James found it and named it. Only its water answers to the name;
// the distance keeps First Light's own lake out of it.
export const onLoch = (x, z) =>
  x > -1480 && x < -100 && z > -290 && z < 760 &&
  Math.sqrt(x * x * 0.68 + (z + 155) ** 2) > 250 &&
  height(x, z) < 0
export function food(x, z) {
  let a = Math.round(x / 68),
    b = Math.round(z / 68),
    list = []
  for (let i = a - 2; i <= a + 2; i++)
    for (let j = b - 2; j <= b + 2; j++) {
      let px = i * 68 + 36 * hash(i, j) - 18,
        pz = j * 68 + 36 * hash(j, i + 26) - 18
      if (!i && !j) {
        px = -5
        pz = -5
      }
      let y = height(px, pz)
      if (y > 0.5)
        list.push({
          id: i + ':' + j,
          x: px,
          z: pz,
          y,
          d: Math.hypot(px - x, pz - z),
        })
    }
  return list.sort((a, b) => a.d - b.d)
}
