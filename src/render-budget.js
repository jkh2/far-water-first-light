import { ramp } from './land.js'

export const closeNear = .055

// Keep the bar visible from the harness and a 4.8 m envelope around the
// sail when the camera retracts. Above the trees, give the lake more depth
// precision. Both ends plateau so small changes in height are free.
export function flightNear(clearance, sailDistance, eyes) {
  const limit = eyes ? .32 : closeNear + (1.5 - closeNear) * ramp(5, 7.5, sailDistance)
  return closeNear + (limit - closeNear) * ramp(12, 44, clearance)
}

// Water samples the reflection with horizontal UV flipped. Reflect the
// camera's actual screen-up axis too, including the roll of the wing.
export function reflectCamera(cam, mirror, direction) {
  const axes = cam.matrixWorld.elements
  cam.getWorldDirection(direction)
  direction.y *= -1
  mirror.position.copy(cam.position)
  mirror.position.y *= -1
  mirror.up.set(axes[4], -axes[5], axes[6])
  mirror.lookAt(direction.add(mirror.position))
}

// The four rays through the corners of a perspective frustum span every
// pixel. Include roll, otherwise a banking glider can lose its reflection.
export const canSeePlane = (forwardY, upY, rightY, tanHalfFov, aspect) =>
  forwardY <= tanHalfFov * (Math.abs(upY) + aspect * Math.abs(rightY)) + 1e-5

// Local diagnostics only. Both renders count, no player or world data leaves
// the browser, and there is no game-state or position setter.
export function frameMeter(renderer) {
  if (new URLSearchParams(location.search).get('stats') !== '1') return null
  const panel = document.createElement('output')
  panel.style.cssText = 'position:fixed;z-index:40;top:66px;right:16px;background:#07151ed9;color:#ecf2dc;font:13px monospace;padding:9px;pointer-events:none;white-space:pre'
  document.body.appendChild(panel)
  const gl = renderer.getContext(), samples = gl.getParameter(gl.SAMPLES)
  const info = renderer.info
  info.autoReset = false
  let start = performance.now(), count = 0, worst = 0, last = start
  return {
    begin() { info.reset() },
    end(now, mirror, near) {
      count++
      worst = Math.max(worst, now-last)
      last = now
      if (now-start < 800) return
      panel.textContent = Math.round(1000*count/(now-start))+' fps   slowest '+Math.round(worst)+' ms\n'+
        info.render.calls+' draws   '+Math.round(info.render.triangles/1000)+'k triangles\n'+
        'Reflection '+(mirror ? 'rendered' : 'skipped')+'   '+samples+'× MSAA   near '+near.toFixed(3)+' m'
      count = worst = 0
      start = now
    },
  }
}
