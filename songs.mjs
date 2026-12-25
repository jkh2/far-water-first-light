// Asks YouTube, once per song, what a link is called and whether its owner lets
// it play outside YouTube. Only the video's own id is ever sent.
export function openSongs(from = 'https://www.youtube.com/oembed') {
  return async function find(video) {
    if (from === 'off') return {}
    try {
      const res = await fetch(from + '?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + video), { signal: AbortSignal.timeout(4000) })
      if (res.status === 401 || res.status === 403) return { error: 'Its owner doesn’t let that one play here. Try another' }
      if (res.status === 400 || res.status === 404) return { error: 'YouTube has no video at that link' }
      if (!res.ok) return {}
      const { title } = await res.json()
      return { title: tidy(title, 100) }
    } catch {
      // No answer is not a no. The song can still play without its name.
      return {}
    }
  }
}
// Someone else's words, on one line, at a sensible length.
export const tidy = (s, n) => (typeof s === 'string' ? s : '').replace(/[\p{Cc}\p{Cf}\s]+/gu, ' ').trim().slice(0, n)
