// Relative mouse motion keeps working at the edge of the screen. Touch and
// stylus input stay on their own pointer so a second finger can steer.
export function attachLook(view, turn, hint) {
  const doc = view.ownerDocument
  let autoStart = true
  let active = false
  let drag = null

  function release() {
    if (active) autoStart = false
    active = false
    drag = null
    if (doc.pointerLockElement === view) doc.exitPointerLock()
  }

  function enable() {
    if (doc.pointerLockElement) return
    autoStart = false
    active = true
    // A sandboxed browser may reject pointer lock. Ordinary mouse movement
    // over the canvas still controls the camera without a held button.
    try {
      view.requestPointerLock?.()?.catch(() => {})
    } catch {
      // Older browsers throw synchronously.
    }
    hint('Mouse look · Esc releases the cursor')
  }

  doc.addEventListener('pointerlockchange', () => {
    if (doc.pointerLockElement !== view) {
      if (active) hint('Click the landscape to resume mouse look')
      active = false
    } else if (!active) {
      // A panel may have opened while the lock request was pending.
      doc.exitPointerLock()
    }
  })
  doc.addEventListener('mousemove', (e) => {
    if (!active) return
    if (doc.pointerLockElement === view || e.target === view) {
      turn(e.movementX, e.movementY)
    }
  })
  view.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') {
      if (e.button === 0) enable()
      return
    }
    if (drag) return
    view.setPointerCapture(e.pointerId)
    drag = e
  })
  view.addEventListener('lostpointercapture', (e) => {
    if (e.pointerId === drag?.pointerId) drag = null
  })
  view.addEventListener('pointermove', (e) => {
    if (e.pointerId !== drag?.pointerId) return
    turn(e.clientX - drag.clientX, e.clientY - drag.clientY)
    drag = e
  })
  return {
    release,
    key(k) {
      if (k === 'escape') release()
      if (autoStart && /^[wasd]$/.test(k)) enable()
    },
  }
}
