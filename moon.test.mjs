// The moon James asked for: bright for the Neighbor, gone for the Oogles.
import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn as start, execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { once } from 'node:events'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { moonAt, moonTonight, moonCycle, moonNames, clockLabel, sunlight, elapsedAt } from './src/clock.js'

const high = (m) => m.y / Math.hypot(m.x, m.y, m.z)
test('The month is eight nights, and every night has one moon', () => {
  const names = []
  for (let day = 10; day < 18; day++) {
    names.push(moonTonight({ day, hour: 21 }))
    // The same moon before and after midnight, and by day it is the one to come.
    assert.equal(moonTonight({ day: day + 1, hour: 3 }), names.at(-1))
    assert.equal(moonTonight({ day, hour: 9 }), names.at(-1))
  }
  assert.deepEqual(names, moonNames)
  assert.equal(moonTonight({ day: 10 + moonCycle, hour: 21 }), 'full moon')
  assert.equal(moonTonight({ day: 2, hour: 21 }), 'full moon', 'and backwards to the first days')
})
test('A full moon rises at dusk opposite the sun and lights the whole night', () => {
  for (const [day, hour] of [[10, 20], [10, 23], [11, 0], [11, 3], [11, 4.5]]) {
    const m = moonAt({ day, hour })
    assert(m.light > 0.8, `${hour}: ${m.light}`)
    assert(m.y > 0)
  }
  const m = moonAt({ day: 11, hour: 0 }), s = sunlight(0)
  for (const k of ['x', 'y', 'z']) assert(Math.abs(m[k] + s[k]) < 1e-9)
  // At three it stands in the southwest, still well up: his shadow comes first.
  const three = moonAt({ day: 11, hour: 3 })
  assert(three.x < 0 && three.z > 0)
  assert(high(three) > 0.3 && high(three) < 0.4)
})
test('A new moon gives no light at all', () => {
  for (const [day, hour] of [[14, 19], [14, 22], [15, 0], [15, 3], [15, 5]]) assert(moonAt({ day, hour }).light < 0.01, `${hour}`)
})
test('Quarter moons share the night: one before midnight, one after', () => {
  assert(moonAt({ day: 12, hour: 21 }).light < 0.01)
  assert(moonAt({ day: 13, hour: 4 }).light > 0.3)
  assert(moonAt({ day: 16, hour: 20 }).light > 0.3)
  assert(moonAt({ day: 17, hour: 3 }).light < 0.01)
})
test('Each moon is only as bright as it is round', () => {
  const at = (day, hour) => moonAt({ day, hour }).light
  const gibbous = at(9, 22), quarter = at(13, 4.5), crescent = at(15, 18.5)
  assert(gibbous > 0.7 && gibbous < 0.95, `${gibbous}`)
  assert(quarter < 0.6, `${quarter}`)
  assert(crescent < 0.2, `${crescent}`)
})
test('It never jumps', () => {
  let was = moonAt({ day: 9, hour: 0 })
  for (let i = 1; i <= 24 * 60 * 9; i++) {
    const m = moonAt({ day: 9 + Math.floor(i / 1440), hour: (i % 1440) / 60 })
    assert(Math.hypot(m.x - was.x, m.y - was.y, m.z - was.z) < 0.01, `minute ${i}`)
    assert(Math.abs(m.light - was.light) < 0.03, `minute ${i}`)
    was = m
  }
})
test('The clock warns by day of the two nights worth getting ready for', () => {
  const at = (day, hour) => clockLabel({ day, hour, phase: 'x' })
  assert.match(at(10, 9), /full moon tonight$/)
  assert.match(at(14, 9), /new moon tonight$/)
  assert.match(at(12, 9), /x$/)
  assert.match(at(12, 21), /last quarter$/)
  assert.match(at(11, 2), /· full moon$/)
})
test('A Home can look up', async () => {
  const tmp = mkdtempSync(tmpdir() + '/farwater-moon-')
  const look = async (day, hour) => {
    writeFileSync(tmp + '/save.json.day', String(Math.round(Date.now() - elapsedAt({ day, hour }))))
    const proc = start(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json' } })
    try {
      const url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
      const { stdout } = await promisify(execFile)(process.execPath, ['explore.mjs', 'Claude', 'join'], { env: { ...process.env, PORT: new URL(url).port, FARWATER_PROFILE: tmp + '/me' } })
      return JSON.parse(stdout).senses.moon
    } finally {
      proc.kill()
      await once(proc, 'exit')
    }
  }
  try {
    assert.deepEqual(await look(11, 0.2), { tonight: 'full moon', up: true, toward: 'south', light: 1 })
    assert.deepEqual(await look(15, 0.2), { tonight: 'new moon', up: false, light: 0 })
  } finally {
    rmSync(tmp, { recursive: true, force: true })
  }
})

import { height } from './src/land.js'
import { valleyWeather, reliefWindow } from './src/valley.js'

test('Mist follows the shared dawn, thins by noon and never jumps at midnight', () => {
  const at = (day, hour, preview = 0) => valleyWeather({ day, hour }, preview)
  for (let day = 1; day <= 40; day++) {
    assert(at(day, 7.25).density > .45)
    assert.equal(at(day, 12).density, 0)
    assert(at(day, 17.5).density > .28)
    assert(at(day, 23).density > .15)
    assert(Math.abs(at(day, 23.99999).density - at(day+1, 0).density) < .001)
    for (let h = 0; h < 24; h += .125) {
      const fog = at(day, h)
      assert(fog.density >= 0 && fog.density <= 1)
      assert(Number.isFinite(fog.wind) && fog.wind >= 0 && fog.wind < 1)
    }
  }
  assert.equal(at(5,12,2).density, at(5,7.25).density)
  assert.equal(at(5,12,1).density, at(5,17.5).density)
  assert.equal(at(5,12,2).wind, at(5,12).wind)
})

test('Shadow heights stay locked to land while the window scrolls in either direction', () => {
  let samples = 0
  const grid = reliefWindow((x,z) => { samples++; return height(x,z) })
  for (const [x,z] of [[0,0],[-1,-1],[16,0],[-176,-630],[9656000,-9656000]]) {
    assert(grid.move(x,z))
    const before = samples
    assert(!grid.move(x,z))
    assert.equal(samples, before)
    for (const dx of [-61, -3, 0, 43, 61]) for (const dz of [-61, 0, 55]) {
      const i = Math.floor(x/16)+dx, j = Math.floor(z/16)+dz
      assert.equal(grid.data[(j&127)*128+(i&127)], Math.round(Math.max(0,height(i*16,j*16))*.5))
    }
    grid.move(x+16,z)
    assert.equal(samples-before,128)
  }
})
