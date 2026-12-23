// A static copy has no room endpoint. A missing page, an HTML fallback or
// an offline visit must still start the local settlement and herd.
export async function detectRoom(protocol, clock, request = fetch) {
  if (protocol !== 'http:' && protocol !== 'https:') return false
  try {
    const sent = performance.now()
    const response = await request('/trail/info')
    if (!response.ok) return false
    const info = await response.json()
    if (info?.farwater !== true) return false
    clock.sample(info.elapsedMs, sent)
    return true
  } catch {
    return false
  }
}
