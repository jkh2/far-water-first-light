import { dayMs, skyHour } from './clock.js'
import { height, ramp } from './land.js'

// Weather belongs to the room clock. A lighting preview changes the light
// and how much mist has burned off, while the wind keeps moving normally.
export function valleyWeather(time, preview = 0) {
  const h = skyHour(time, preview)
  const phase = (time.day + h / 24) * 2.4
  const wet = .8 + .2 * Math.cos(phase)
  const dawn = ramp(3, 6.3, h) * (1 - ramp(6.6, 9.8, h))
  const evening = ramp(15.9, 18.2, h)
  const night = 1 - ramp(3, 6.3, h)
  const density = wet * (dawn + .47 * night + evening * (.72 - .25 * ramp(19, 23, h)))
  const drift = ((time.day - 1) * dayMs + time.hour * dayMs / 24) / 720000
  return { density, wind: drift - Math.floor(drift) }
}

// One 16 KiB height texture, used only for sunlight. Address by world cell
// modulo 128, so crossing a cell only replaces the newly exposed strips.
export function reliefWindow(sample = height) {
  const data = new Uint8Array(128 * 128)
  let left, top
  function fill(x0, x1, z0, z1) {
    for (let j = z0; j < z1; j++)
      for (let i = x0; i < x1; i++)
        data[(j & 127) * 128 + (i & 127)] =
          Math.round(Math.max(0, Math.min(510, sample(i * 16, j * 16))) * .5)
  }
  function move(x, z) {
    const a = Math.floor(x / 16) - 64, b = Math.floor(z / 16) - 64
    if (a === left && b === top) return false
    if (left === undefined || Math.abs(a-left) >= 128 || Math.abs(b-top) >= 128) {
      fill(a, a+128, b, b+128)
    } else {
      if (a < left) fill(a, left, b, b+128)
      if (a > left) fill(left+128, a+128, b, b+128)
      const lo = Math.max(left, a), hi = Math.min(left, a) + 128
      if (b < top) fill(lo, hi, b, top)
      if (b > top) fill(lo, hi, top+128, b+128)
    }
    left = a
    top = b
    return true
  }
  return { data, move }
}
