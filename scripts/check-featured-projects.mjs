// Featured projects must lead Home work, retain the full gallery, and return to the featured section.
import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const base = process.env.BASE ?? 'http://localhost:5190'
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
try {
  for (const width of [1440, 1024, 390, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
    await page.goto(base + '/#work')
    const cards = page.locator('#work .featured-projects__card')
    await cards.first().waitFor()
    assert.equal(await cards.count(), 2)
    assert.deepEqual(await cards.evaluateAll(links => links.map(link => link.pathname)), ['/work/ghl/jtonecraft', '/work/ghl/reviewguard'])
    assert.ok(await page.locator('#work .featured-projects').evaluate(featured => featured.compareDocumentPosition(document.querySelector('#work .wb__grid')) & Node.DOCUMENT_POSITION_FOLLOWING))
    assert.equal(await page.locator('#work .wb__tile[href="/work/case-studies"]').count(), 1)
    assert.ok(await cards.evaluateAll(links => links.every(link => link.scrollWidth <= link.clientWidth + 1)))
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    for (const [index, id, name] of [[0, 'jtonecraft', 'JToneCraft'], [1, 'reviewguard', 'ReviewGuard']]) {
      const card = cards.nth(index)
      await card.scrollIntoViewIfNeeded()
      await card.locator('img').evaluate(img => img.decode())
      await card.click()
      await page.waitForURL('**/work/ghl/' + id)
      assert.equal(await page.locator('.ghl-study h1').textContent(), name)
      const back = page.getByRole('link', { name: 'Back to featured projects' }).first()
      assert.equal(await back.getAttribute('href'), '/#work')
      await back.click()
      await page.waitForURL('**/#work')
      await cards.first().waitFor()
    }
    await page.close()
    console.log('PASS: featured projects at ' + width + 'px')
  }
} finally {
  await browser.close()
}
