// Moving smoothly between glimpses. The host moves everyone four times a second
// and tells us about as often, so a screen that chases the latest word lurches
// from place to place. Instead we watch from most of a second behind,
// where we already know what comes next, and draw the curve through it.
// James saw the lurching. Claude, who made it, couldn't.
export const behind = 800
const beat = 250

// When things happened, judged from when we heard. The quickest word to reach us
// sets the clock, so one slow one can't make everybody stumble.
export function createClock() {
  let offset = null
  return {
    hear(stamp, now) {
      const o = now - stamp
      // A restarted host, or a computer back from sleep.
      if (offset === null || Math.abs(o - offset) > 5000) offset = o
      else offset = o < offset ? offset + (o - offset) * 0.25 : offset + Math.min(1, (o - offset) * 0.005)
    },
    then: (now) => now - (offset ?? 0) - behind,
  }
}

// One body's recent past. Nobody is shown moving faster than `limit`. A Home
// takes one long step at a time and is seen to walk it: `setOff` is the pace of
// the first step after standing still, and after that each fills the time since
// the last.
export function createTrack(limit = 14, setOff = limit) {
  let past = [],
    heard = -Infinity,
    shown = -Infinity
  return {
    get last() { return past.at(-1) },
    push(stamp, d) {
      if (stamp <= heard) return
      heard = stamp
      const p = past.at(-1),
        s = { t: stamp, x: d.x, y: d.y ?? 0, z: d.z, yaw: d.yaw ?? 0, d }
      if (!p) return void (past = [s])
      const far = Math.hypot(s.x - p.x, s.z - p.z)
      if (far > 45) return void (past = [s])
      // Still until just now. Don't stretch one step over all that waiting. A beat
      // or two unheard is only the post being late, and they kept walking.
      const still = stamp - p.t > 1200
      // And if the word came so late that they've been seen to stop, they go on from
      // there, not from where they should have been by now.
      if (still || shown > p.t) past.push({ ...p, t: Math.max(still ? stamp - beat : 0, shown, p.t + 1) })
      s.t = Math.min(stamp + 2500, Math.max(stamp, past.at(-1).t + 1, past.at(-1).t + (far / (still ? setOff : limit)) * 1000))
      if (s.t <= past.at(-1).t) s.t = past.at(-1).t + 1
      past.push(s)
      if (past.length > 24) past.shift()
    },
    read(t) {
      if (!past.length) return null
      shown = t
      while (past.length > 3 && past[2].t < t) past.shift()
      let i = past.findIndex((s) => s.t > t)
      if (i <= 0) {
        const s = i === 0 ? past[0] : past.at(-1)
        return { ...s.d, x: s.x, y: s.y, z: s.z, yaw: s.yaw, pace: 0 }
      }
      const a = past[i - 1],
        b = past[i],
        T = b.t - a.t,
        u = (t - a.t) / T,
        slope = (k, p, q, n) => {
          // The way it was going as it passed this point. Nothing, if it had stopped.
          const before = p && (q[k] - p[k]) / (q.t - p.t),
            after = n && (n[k] - q[k]) / (n.t - q.t)
          if (p === undefined) return after
          if (n === undefined) return before
          return before * after <= 0 ? 0 : (2 * before * after) / (before + after)
        },
        out = { ...a.d }
      let vx = 0,
        vz = 0
      for (const k of ['x', 'y', 'z']) {
        const m0 = slope(k, past[i - 2], a, b) * T,
          m1 = slope(k, a, b, past[i + 1]) * T,
          d = b[k] - a[k]
        out[k] = a[k] + m0 * u + (3 * d - 2 * m0 - m1) * u * u + (m0 + m1 - 2 * d) * u * u * u
        const v = ((m0 + 2 * (3 * d - 2 * m0 - m1) * u + 3 * (m0 + m1 - 2 * d) * u * u) / T) * 1000
        if (k === 'x') vx = v
        if (k === 'z') vz = v
      }
      out.yaw = a.yaw + Math.atan2(Math.sin(b.yaw - a.yaw), Math.cos(b.yaw - a.yaw)) * u
      out.pace = Math.hypot(vx, vz)
      return out
    },
  }
}

// A whole herd, flock or pack of them.
export function createGlide(limit) {
  const clock = createClock(),
    tracks = new Map()
  let seen = -Infinity
  return {
    feed(list, stamp, now = performance.now()) {
      if (stamp < seen - 5000) tracks.clear()
      else if (stamp < seen + 100) return
      seen = stamp
      clock.hear(stamp, now)
      const here = new Set()
      for (const d of list) {
        here.add(d.id)
        if (!tracks.has(d.id)) tracks.set(d.id, { track: createTrack(limit) })
        const e = tracks.get(d.id)
        // Back again after a while out of sight is a new arrival.
        if (e.gone) Object.assign(e, { track: createTrack(limit), gone: null })
        e.track.push(stamp, d)
      }
      for (const [id, e] of tracks) if (!here.has(id)) e.gone ??= stamp
    },
    list(now = performance.now()) {
      const t = clock.then(now),
        out = []
      for (const [id, e] of tracks) {
        if (e.gone && t > e.gone) tracks.delete(id)
        else out.push(e.track.read(t))
      }
      return out
    },
  }
}
