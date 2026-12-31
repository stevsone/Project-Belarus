// Run with Playwright Core and Google Chrome against the local game server.
import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 850 } })
const errors = []
page.on('pageerror', (e) => {
  errors.push(e.message)
  console.error(e.stack)
})
page.on('response', (r) => {
  if (r.status() >= 400) errors.push(r.url())
})
const click = (selector) => page.locator(selector).first().click({ timeout: 5000 })
const waitReady = async () => {
  await page.waitForFunction(() => window.__g?.ready, null, { timeout: 60000 })
  await page.waitForSelector('#load', { state: 'detached' })
}
const photo = async (name) => {
  if (process.env.PICTURES)
    await page.screenshot({ path: process.env.PICTURES + '/' + name + '.jpg', quality: 94 })
}
try {
  await page.addInitScript(() => {
    const connect = AudioNode.prototype.connect
    AudioNode.prototype.connect = function (destination, ...args) {
      if (destination instanceof AudioDestinationNode) {
        const scope = this.context.createAnalyser()
        connect.call(this, scope)
        window.measure = () => {
          const values = new Float32Array(scope.fftSize)
          scope.getFloatTimeDomainData(values)
          return Math.max(...values.map(Math.abs))
        }
      }
      return connect.call(this, destination, ...args)
    }
  })
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(-200))})
  await page.goto('http://127.0.0.1:5188/')
  await waitReady()
  const screen=async name=>assert.equal(await page.locator('#menu').getAttribute('data-screen'),name)
  await screen('home')
  await photo('home')
  for(const name of ['career','hub','fleet']){
    await page.keyboard.press('Enter')
    await screen(name)
    await page.waitForTimeout(430)
    await photo(name)
  }
  await click('[data-cmd=inspect]')
  await screen('inspect')
  await page.keyboard.press('Escape')
  await screen('fleet')
  await click('[data-switch="1"]')
  await click('[data-switch="-1"]')
  await page.waitForTimeout(550)
  await photo('garage')
  assert.equal(await page.locator('#lineup button').count(), 9)
  const lineup = ['e46','gti','eclipse','a80','se3p','evo','cayman','p997','c209']
  assert.deepEqual(await page.evaluate(() => __g.LIST.map((c) => c.id)), lineup)
  for (let i = 0; i < lineup.length; i++) {
    await click('#count')
    await click('[data-index="' + i + '"]')
    await click('[data-cmd=sound]')
    await page.waitForTimeout(500)
    const [id, level, wheels] = await page.evaluate(() => [
      __g.P.sp.id,
      window.measure(),
      __g.car().wheels.length,
    ])
    console.log(id, level, wheels)
    assert.ok(level > 0.0005 && level < 1.1)
    assert.equal(id, lineup[i])
    assert.equal(wheels, 4)
    await page.waitForTimeout(200)
    await photo(id)
    assert.ok(await page.evaluate(()=>{
      let ok=true
      __g.car().root.traverse(o=>{if(o.geometry?.attributes.position?.array.some(x=>!Number.isFinite(x)))ok=false})
      return ok
    }))
    await click('[data-cmd=play]')
    await page.keyboard.down('w')
    await page.waitForTimeout(760)
    await page.keyboard.up('w')
    assert.ok(await page.evaluate(() => __g.P.v > 1))
    if(id==='cayman')await photo('minsk')
    await page.keyboard.press('g')
    await page.waitForTimeout(380)
  }
  await click('#count')
  await click('[data-index="0"]')
  await click('[data-cmd=tune]')
  for (const k of ['motor', 'turbo', 'tires', 'brakes', 'rim', 'wing', 'kit', 'nitro', 'vinyl'])
    await click('[data-mod=' + k + '] [data-dir="1"]')
  await click('[data-paint="3"]')
  await page.waitForTimeout(300)
  await photo('tuning')
  const setup = () => page.evaluate(() => __g.P.sp.setup)
  const before = await setup()
  await page.reload()
  await waitReady()
  assert.deepEqual(before, await setup())
  await page.keyboard.press('m')
  await page.getByText('Гродно', { exact: true }).first().click()
  await page.waitForFunction(() => document.querySelector('#trip').classList.contains('hide'), null, {
    timeout: 45000,
  })
  assert.ok(await page.evaluate(() => Math.abs(__g.C.ox) > 200000))
  await click('#go')
  await page.keyboard.down('w')
  await page.waitForTimeout(900)
  await page.keyboard.down('Shift')
  await page.waitForTimeout(720)
  const [speed, charge] = await page.evaluate(() => [__g.P.v, __g.P.charge])
  console.log('Гродно', speed, charge)
  assert.ok(speed > 2 && charge < 1)
  await photo('drive')
  await page.keyboard.up('Shift')
  await page.keyboard.up('w')
  await page.keyboard.press('v')
  await page.waitForTimeout(450)
  assert.equal(await page.evaluate(() => __g.S.view), 1)
  await page.keyboard.press('g')
  await page.waitForTimeout(480)
  await click('[data-cmd=tune]')
  await click('#stock')
  assert.deepEqual(await setup(), await page.evaluate(() => __g.P.sp.defaults))
  assert.deepEqual(errors, [])
  console.log('PASS')
} finally {
  await browser.close()
}
