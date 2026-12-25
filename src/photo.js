// "We can take screen shots! You could make a button." James, planning a long
// walk. The picture is the world alone, with none of the controls on it.
const two = (n) => String(n).padStart(2, '0')
// Where and when it was taken, kept in the name so an album sorts itself.
export function photoName(place, p, when = new Date()) {
  const where = String(place || 'Farwater').replace(/[^\p{L}\p{N} '-]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 40) || 'Farwater'
  const day = `${when.getFullYear()}-${two(when.getMonth() + 1)}-${two(when.getDate())} ${two(when.getHours())}.${two(when.getMinutes())}.${two(when.getSeconds())}`
  return `${day} ${where} (${Math.round(p.x)}, ${Math.round(p.z)}).png`
}
// Call it straight after drawing: the canvas is wiped before the next frame.
export function develop(canvas, name, done) {
  canvas.toBlob((blob) => {
    if (!blob) return done(false)
    const a = document.createElement('a'),
      url = URL.createObjectURL(blob)
    a.href = url
    a.download = name
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 10000)
    done(true)
  }, 'image/png')
}
