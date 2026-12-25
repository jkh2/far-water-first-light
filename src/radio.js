import { height } from './land.js'
// A radio on a stump by the welcome fire. The idea is James's, from the family's
// Firelight; that every song is signed, and that the music fades so the quiet
// shore stays quiet, is Wren's. Everyone hears the same song at the same moment.
// The music itself is YouTube's own player in each person's browser.
export const reach = 1.9
export const hearing = 45
export const most = 8
const longest = 6 * 3600000
const stand = { x: -5.8, z: -9.6 }

// It belongs to the welcome fire, and steps aside for anything built there.
export function radioAt(pieces) {
  if (!pieces.some((a) => a.id === 'welcome-fire') || pieces.some((a) => covers(a))) return null
  return { ...stand, y: height(stand.x, stand.z) }
}
export const covers = (a) => a.id !== 'welcome-fire' && ['deck', 'fire', 'sign'].includes(a.kind) && Math.abs(a.x - stand.x) < 1.8 && Math.abs(a.z - stand.z) < 1.8
export const inReach = (at, p) => !!at && !p.under && !p.airborne && Math.hypot(p.x - at.x, p.z - at.z) <= reach

// 1 beside it, about a third at 20 m, nothing by 45.
export const loudness = (d) => Math.max(0, Math.min(1, 1 - (d - 1.5) / (hearing - 1.5))) ** 2

// The video a link means, from any common shape of YouTube link, or null.
export function videoOf(text) {
  const s = String(text || '').trim()
  let id = null
  if (/^[\w-]{11}$/.test(s)) return s
  try {
    const u = new URL(/^https?:/i.test(s) ? s : 'https://' + s),
      site = u.hostname.toLowerCase().replace(/^(www|m|music)\./, '')
    if (site === 'youtu.be') id = u.pathname.slice(1)
    else if (site === 'youtube.com' || site === 'youtube-nocookie.com')
      id = u.searchParams.get('v') || u.pathname.match(/^\/(?:shorts|embed|live|v)\/([^/]+)/)?.[1]
  } catch {}
  return /^[\w-]{11}$/.test(id || '') ? id : null
}

export const createRadio = () => ({ now: null, next: [] })
const start = (radio, song, now) => (radio.now = song ? { ...song, since: now } : null)
// A song nobody heard to its end must not hold the radio for ever.
export function settleRadio(radio, now) {
  if (radio.now && now - radio.now.since > longest) start(radio, radio.next.shift(), now)
}
export function putOn(radio, song, now) {
  settleRadio(radio, now)
  if (radio.now && radio.next.length >= most) return 'The radio has enough songs waiting. Try again after this one'
  if (!radio.now) {
    start(radio, song, now)
    return 'You put on ' + nameOf(song)
  }
  radio.next.push(song)
  return `${nameOf(song)} is ${radio.next.length === 1 ? 'next' : 'number ' + radio.next.length + ' in line'}`
}
// Several browsers finish the same song at nearly the same moment, so the one
// that ended has to be named, or the next song would be skipped as well.
export function ended(radio, id, now) {
  if (!radio.now || radio.now.id !== id) return false
  start(radio, radio.next.shift(), now)
  return true
}
export function skip(radio, now) {
  if (!radio.now) return 'The radio is already quiet'
  start(radio, radio.next.shift(), now)
  return radio.now ? 'Now playing ' + nameOf(radio.now) : 'That was the last song. The radio goes quiet'
}
export function turnOff(radio) {
  if (!radio.now) return 'The radio is already quiet'
  radio.now = null
  radio.next = []
  return 'You turn the radio off'
}
export const nameOf = (song) => (song.title ? `“${song.title}”` : 'a song')
// What everyone may know. Time already played, so no clock has to agree with ours.
export function radioView(radio, now) {
  const tell = ({ id, title, words, by, kind }) => ({ id, ...(title && { title }), ...(words && { words }), by, kind })
  return {
    now: radio.now && { ...tell(radio.now), video: radio.now.video, played: now - radio.now.since },
    next: radio.next.map(tell),
  }
}
