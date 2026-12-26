// One Farwater day takes five real hours. A new world opens at 07:15.
// Only the sky uses accelerated time. Motion, needs and breath use real seconds.
export const dayMs = 5 * 60 * 60 * 1000
const startHour = 7.25

export function worldTime(elapsedMs) {
  const hours = startHour + (Math.max(0, elapsedMs) * 24) / dayMs
  const day = 1 + Math.floor(hours / 24)
  const hour = hours % 24
  const phase =
    hour < 5
      ? 'night'
      : hour < 7
        ? 'dawn'
        : hour < 11
          ? 'morning'
          : hour < 14
            ? 'midday'
            : hour < 17
              ? 'afternoon'
              : hour < 19
                ? 'dusk'
                : 'night'
  return { day, hour, phase }
}

// The other way round: how long the world has been running at a given time.
export const elapsedAt = ({ day, hour }) => (((day - 1) * 24 + hour - startHour) * dayMs) / 24

export function clockLabel({ day, hour, phase }) {
  const minutes = Math.floor(hour * 60 + 1e-8) % 1440
  const two = (n) => String(n).padStart(2, '0'),
    moon = moonTonight({ day, hour }),
    dark = hour < 5 || hour >= 19
  // By day, only a night worth getting ready for is mentioned.
  const sky = dark ? ` · ${moon}` : /^(full|new)/.test(moon) ? ` · ${moon} tonight` : ''
  return `Day ${day} · ${two(Math.floor(minutes / 60))}:${two(minutes % 60)} · ${phase}${sky}`
}

// The host sends elapsed time, so neither the visitor's timezone nor the
// difference between their wall clock and the host's affects a shared sunset.
export function skyClock(
  started,
  now = Date.now,
  mono = () => performance.now(),
) {
  let anchor
  return {
    sample(elapsedMs, sent) {
      if (!Number.isFinite(elapsedMs) || elapsedMs < 0) return
      const received = mono()
      const rtt = Math.max(0, received - sent)
      if (anchor !== undefined && rtt > 2000) return
      const next = received - elapsedMs - rtt / 2
      // Ignore small timing jitter. Reacquire on wake or after a host change.
      if (anchor === undefined || Math.abs(next - anchor) > 250) anchor = next
    },
    read() {
      return worldTime(anchor === undefined ? now() - started : mono() - anchor)
    },
  }
}

// The moon goes from full to dark and back in eight Farwater nights, forty real
// hours. James's idea, for the Neighbor (full) and the Oogles (none). The first
// one he saw was full on the night of day 10, Christmas Eve 2026, the same night
// a real full moon rose over his valley.
export const moonCycle = 8
const firstFull = 10
export const moonNames = ['full moon', 'waning gibbous', 'last quarter', 'waning crescent', 'new moon', 'waxing crescent', 'first quarter', 'waxing gibbous']
const wrap = (a, n) => ((a % n) + n) % n
// Which moon belongs to this night, or to the night ahead if it is day.
export const moonTonight = ({ day, hour }) => moonNames[wrap((hour < 5 ? day - 1 : day) - firstFull, moonCycle)]
export function moonAt({ day, hour }) {
  // 0 is full, a half is dark. It rises later every night, as it really does.
  const age = wrap(day - 1 + hour / 24 - firstFull, moonCycle) / moonCycle,
    path = sunlight(wrap(hour - 24 * age, 24)),
    lit = (1 + Math.cos(2 * Math.PI * age)) / 2,
    rise = Math.min(1, Math.max(0, (0.06 - path.y) / 0.26))
  return { x: -path.x, y: -path.y, z: -path.z, age, lit, light: lit * rise * rise * (3 - 2 * rise) }
}

// The sun crosses the lake from east to west. These input vectors are
// normalized by the renderer. A full moon follows the opposite arc.
export function sunlight(hour) {
  const angle = ((hour - 6) * Math.PI) / 12
  const y = Math.sin(angle)
  const smooth = (x) => {
    x = Math.min(1, Math.max(0, x))
    return x * x * (3 - 2 * x)
  }
  return {
    x: Math.cos(angle),
    y: 0.95 * y,
    z: 1.1 * y - 0.88,
    dusk: 1 - smooth(Math.abs(y) / 0.44),
    night: 1 - smooth((y + 0.26) / 0.33),
  }
}

// Each cloud octave repeats exactly after ten texture widths (10, 37, 130).
// Reduce on the CPU so a long-running room never loses GPU precision.
export function cloudOffset({ day, hour }) {
  return (
    (((((day - 1) * 24 + hour - startHour) * dayMs) / 24000) * 0.00095) % 10
  )
}

export const skyHour = (time, preview) => preview === 1 ? 17.5 : preview === 2 ? startHour : time.hour

export function skyView(time, preview = 0) {
  const hour = skyHour(time, preview)
  return { ...sunlight(hour), drift: cloudOffset(time), moon: moonAt({ day: time.day, hour }) }
}
