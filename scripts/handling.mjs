import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
globalThis.window = globalThis
globalThis.localStorage = {}
await import('../public/street/fleet.js')
await import('../public/street/handling.js')
const { cars, power, input, catchSlide, resetDrive, updateSpeedbreaker } = Street
await import('../public/street/workshop.js')
assert.equal(cars.length, 25)
assert.equal(new Set(cars.map(c => c.id)).size, cars.length)
for (const c of cars) {
  assert.ok(existsSync(new URL('../public/' + c.glb, import.meta.url)), c.id + ' missing GLB')
}
const axles = [1.32,-1.32].flatMap(x => [-.8,.8].map(z => ({
  x,z,f: +(x > 0),r:.32,h:{rotation:{}},m:{rotation:{z:0}},
})))
Street.rollWheels(axles,.45,10,.1)
const [fl,fr,rl,rr] = axles
assert.ok(fr.h.rotation.y < fl.h.rotation.y && fl.h.rotation.y < 0)
assert.ok(Math.abs(fr.m.rotation.z) < Math.abs(fl.m.rotation.z))
assert.ok(rl.h.rotation.y === 0 && rr.h.rotation.y === 0)
Street.rollWheels(axles,.45,-10,.1)
assert.ok(axles.every(w => Math.abs(w.m.rotation.z) < 1e-8))
Street.rollWheels(axles,-.45,0,.1,1,{rwd:true})
assert.ok(fl.h.rotation.y > fr.h.rotation.y && fr.h.rotation.y > 0)
assert.ok(fl.m.rotation.z === 0 && rl.m.rotation.z < 0)
assert.equal(cars[0].id, 'e46')

function pull(sp, hz, nos) {
  const car = { sp }
  resetDrive(car)
  let v = 0,
    t = 0
  const dt = 1 / hz
  for (; t < 12 && v < 100 / 3.6; t += dt) {
    const { thrust, top } = power(car, dt, v, 1, 0, false, nos, true)
    v += thrust * (1 - (v / top) ** 2.23) * dt
  }
  assert.ok(v > 27 && car.gear >= 2)
  return t
}

for (const sp of cars) {
  const dt = 1 / 120,
    p = { sp }
  resetDrive(p)
  const base = pull(sp, 120, false),
    boost = pull(sp, 120, true)
  assert.ok(boost < base - 0.35, `NOS boost check failed for ${sp.id}`)
  assert.ok(Math.abs(base - pull(sp, 240, false)) < 0.06, `timestep invariance failed for ${sp.id}`)
  // Sample the depletion event. Charge recovers while the empty lockout is active.
  for (let n = 0; n < 1200 && !p.empty; n++) power(p, dt, 32, true, false, false, true, true)
  assert.equal(p.charge, 0)
  assert.equal(p.empty, true)
  power(p, dt, 32, true, false, false, true, true)
  assert.equal(p.boosting, false)
  for (let n = 0; n < 1000; n++) power(p, dt, 32, true, false, false, false, true)
  assert.ok(p.charge > 0.25)
  input(p, dt, 12, 1, 0, false, 1)
  const slow = p.st
  resetDrive(p)
  input(p, dt, 55, 1, 0, false, 1)
  assert.ok(p.st < slow * 0.5)
  for (let n = 0; n < 50; n++) input(p, dt, 22, 1, -1, true, 1)
  assert.ok(p.drift > 0.8)
  let slip = -5,
    yaw = 0.77
  for (let n = 0; n < 240; n++) {
    input(p, dt, 22, 0, slip, false, 1)
    ;[slip, yaw] = catchSlide(p, dt, 22, slip, yaw, 0, sp.grip, false)
  }
  assert.ok(Math.abs(slip) < 1.55 && Math.abs(yaw) < 0.03)
  console.log(`${sp.blacklist.padEnd(13)} ${sp.name.padEnd(28)} | 0-100: ${base.toFixed(2)}s (NOS ${boost.toFixed(2)}s)`)
}
// Speedbreaker check
updateSpeedbreaker(0.5, true, 40)
assert.ok(Street.timeScale < 0.5, 'Speedbreaker slow-mo failed')
updateSpeedbreaker(2.0, false, 40)
assert.ok(Street.timeScale > 0.9, 'Speedbreaker recovery failed')
console.log(`ALL ${cars.length} CARS + WHEELS + SPEEDBREAKER PHYSICS PASS`)
