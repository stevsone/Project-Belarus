import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'

const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 1440, height: 850 } })
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text().slice(-300))
})
page.on('response', (r) => {
  if (r.status() >= 400) errors.push(r.url())
})
const photo = async (id) => {
  if (process.env.PICTURES)
    await page.screenshot({
      path: process.env.PICTURES + '/' + id + '.jpg',
      quality: 94,
    })
}
try {
  await page.goto('http://127.0.0.1:5188/')
  await page.waitForFunction(() => window.__g?.ready, null, { timeout: 60000 })
  await page.waitForSelector('#load', { state: 'detached' })
  assert.equal(await page.title(), 'BELARUS')
  const counts = await page.evaluate(() => {
    const { stations, entrances, cinemas } = Street.minsk
    return [
      stations.length,
      entrances.length,
      cinemas.length,
      stations.every((n) =>
        entrances.some((item) => item[3].split('/').includes(n)),
      ),
    ]
  })
  assert.deepEqual(counts, [36, 244, 11, true])
  const pick = page.locator('#minskTrips select')
  for (const [number, loc, id] of [
    [0, 'Национальная библиотека', 'library'],
    [0, 'Минск-Мир · Авиа Молл', 'avia'],
    [2, 'Пушкинская', 'metro'],
    [2, 'Грушевка', 'grush'],
    [0, 'Стела «Минск — город-герой»', 'stela'],
    [1, 'Аврора', 'aurora'],
    [0, 'Раковский Кирмаш', 'kirmash'],
    [0, 'Парк Горького', 'gorky'],
  ]) {
    await page.keyboard.press('m')
    await page.locator('#wx .chip').nth(2).click()
    await page.locator('#wx .chip').last().click()
    await pick.nth(number).selectOption(loc)
    await page.waitForSelector('#trip.hide', {
      state: 'attached',
      timeout: 45000,
    })
    if (id === 'metro') {
      assert.equal(await pick.nth(3).locator('option').count(), 13)
      await photo('map')
    }
    await page.keyboard.press('Enter')
    await page.waitForTimeout(3300)
    assert.equal(await page.evaluate(() => __g.S.mode), 'play')
    console.log(id, await page.evaluate(() => [__g.P.x, __g.P.z]))
    await photo(id)
    if (id === 'gorky') assert.equal(await page.evaluate(() => __g.C.blAt(753,-748)), -1)
    if (id === 'avia') {
      await page.keyboard.press('v')
      await page.waitForTimeout(650)
      await photo('cockpit')
      await page.keyboard.press('v')
    }
    if (id === 'metro') {
      const blocked = await page.evaluate(
        () =>
          Street.minsk.entrances
            .filter((e) => e[3] === 'Пушкинская')
            .filter(
              ([x, z, a]) =>
                __g.C.blAt(x + Math.cos(a) * 3, z + Math.sin(a) * 3) >= 0,
            ).length,
      )
      assert.equal(blocked, 0)
    }
    await page.keyboard.press('g')
    await page.waitForTimeout(410)
  }
  assert.deepEqual(errors, [])
  console.log('PASS')
} finally {
  await browser.close()
}
