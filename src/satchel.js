// What you carry, laid out in slots. James: "press i to open inventory", with Rust
// and 7 Days to Die for models.
export const slots = 18
const art = {
  wood: '<path d="M6 22 34 10a7 7 0 0 1 6 13L13 36a7 7 0 0 1-7-14Z" fill="#8a5a34"/><ellipse cx="10" cy="29" rx="5.5" ry="7.2" transform="rotate(-24 10 29)" fill="#d9b27a"/><ellipse cx="10" cy="29" rx="2.6" ry="3.6" transform="rotate(-24 10 29)" fill="none" stroke="#a87c48"/>',
  stone: '<path d="M6 30 11 17 22 10 35 15 41 28 34 37 14 38Z" fill="#8f938f"/><path d="M11 17 22 10 35 15 24 21Z" fill="#b4b8b2"/><path d="M24 21 35 15 41 28 34 37Z" fill="#767b78"/>',
  flask: '<path d="M19 6h10v6c6 2 9 7 9 14v11a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V26c0-7 3-12 9-14Z" fill="#4f7f86"/><path d="M18 5h12v5H18Z" fill="#2c4146"/><path d="M14 27h20v9H14Z" fill="#a6e4ff"/>',
  spray: '<path d="M16 16h16v26a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3Z" fill="#d9542b"/><path d="M18 10h12v6H18Z" fill="#2b2b2b"/><path d="M30 6v6H20V8Z" fill="#444"/><path d="M16 25h16v8H16Z" fill="#ffe5af"/>',
  glass: '<path d="M8 40 13 12h9l2 28ZM40 40 35 12h-9l-2 28Z" fill="#3b4247"/><path d="M20 18h8v8h-8Z" fill="#22282b"/><ellipse cx="16" cy="40" rx="8" ry="4" fill="#8fc7d8"/><ellipse cx="32" cy="40" rx="8" ry="4" fill="#8fc7d8"/>',
  flashlight: '<path d="M6 18h20l8-6v24l-8-6H6Z" fill="#53585c"/><path d="M34 12h5v24h-5Z" fill="#ffe59a"/><path d="M13 16h7v3h-7Z" fill="#c5413a"/>',
  torch: '<path d="m21 20 6 0-1 24h-4Z" fill="#7a5232"/><path d="M24 3c2 6 9 8 8 15a8 8 0 0 1-16 0c0-4 3-5 4-9 2 1 3 3 3 5 2-3 2-7 1-11Z" fill="#ff9a38"/>',
}
// Everyone has a flask and a flashlight. The rest is what you've gathered.
export function contents(pack, me, sips, puffs) {
  return [
    { kind: 'flask', name: 'Canteen', count: `${me.flask}/${sips}`, note: 'F to drink' },
    puffs && { kind: 'spray', name: 'Bear spray', count: `${me.spray}/${puffs}`, note: 'R to spray' },
    { kind: 'flashlight', name: 'Flashlight', count: '', note: 'L to switch on' },
    me.light === 'torch' && { kind: 'torch', name: 'Torch', count: '', note: 'Burning' },
    { kind: 'glass', name: 'Binoculars', count: '', note: 'Hold Z' },
    pack.wood > 0 && { kind: 'wood', name: 'Wood', count: pack.wood, note: 'From firs' },
    pack.stone > 0 && { kind: 'stone', name: 'Stone', count: pack.stone, note: 'From the ground' },
  ].filter(Boolean)
}
export function layOut(box, items) {
  box.replaceChildren(
    ...Array.from({ length: slots }, (_, n) => {
      const cell = document.createElement('div'),
        it = items[n]
      if (!it) return cell
      cell.className = 'held'
      cell.title = it.name + ' · ' + it.note
      cell.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true">${art[it.kind]}</svg>`
      const name = document.createElement('small'),
        count = document.createElement('b')
      name.textContent = it.name
      count.textContent = it.count
      cell.append(name, count)
      return cell
    }),
  )
}
