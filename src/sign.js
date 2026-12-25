import * as T from 'three'
// The words on a signpost, painted on both faces of the board so it reads from
// either side. The board and post are cut with the rest of the timber.
export function lettering({ text, maker, made }) {
  const w = 768,
    h = 448,
    c = document.createElement('canvas'),
    g = c.getContext?.('2d')
  if (!g) return null
  c.width = w
  c.height = h
  g.fillStyle = '#c9955c'
  g.fillRect(0, 0, w, h)
  for (let y = 6; y < h; y += 9) {
    g.fillStyle = `rgba(70,38,18,${0.05 + 0.05 * Math.abs(Math.sin(y * 1.7))})`
    g.fillRect(0, y, w, 3)
  }
  g.fillStyle = '#2c170c'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  // Largest lettering that fits, so a short sign can be read from a distance.
  let lines = [],
    size = 92
  for (; size >= 26; size -= 3) {
    g.font = `600 ${size}px Georgia, serif`
    lines = ['']
    for (const word of text.split(' ')) {
      const next = (lines.at(-1) + ' ' + word).trim()
      if (g.measureText(next).width <= w - 70 || !lines.at(-1)) lines[lines.length - 1] = next
      else lines.push(word)
    }
    if (lines.length * size * 1.18 < h - 110 && lines.every((l) => g.measureText(l).width <= w - 40)) break
  }
  const top = (h - 60) / 2 - ((lines.length - 1) * size * 1.18) / 2
  lines.forEach((l, i) => g.fillText(l, w / 2, top + i * size * 1.18, w - 40))
  g.font = 'italic 27px Georgia, serif'
  g.globalAlpha = 0.75
  g.fillText(`${maker} · ${new Date(made).toLocaleDateString([], { year: 'numeric', month: 'long', day: 'numeric' })}`, w / 2, h - 36, w - 60)
  const map = new T.CanvasTexture(c)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 8
  const mat = new T.MeshStandardMaterial({ map, roughness: 0.9 }),
    face = new T.PlaneGeometry(1.5, 0.875),
    group = new T.Group()
  for (const back of [0, 1]) {
    const m = new T.Mesh(face, mat)
    m.position.set(0, 1.42, back ? -0.056 : 0.056)
    m.rotation.y = back * Math.PI
    group.add(m)
  }
  group.dispose = () => {
    map.dispose()
    mat.dispose()
    face.dispose()
  }
  return group
}
