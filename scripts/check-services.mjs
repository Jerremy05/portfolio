// Verify the service index at each layout transition, including keyboard access.
import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const base = process.env.BASE ?? 'http://localhost:5190'
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
try {
  for (const width of [1440, 1280, 1024, 820, 390, 320]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      hasTouch: width < 1024,
      reducedMotion: width === 1280 ? 'no-preference' : 'reduce',
    })
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    await page.addInitScript(light => localStorage.setItem('pv2-theme', light ? 'light' : 'dark'), width === 390 || width === 1280)
    await page.goto(base, { waitUntil: 'domcontentloaded' })
    const rows = page.locator('#services [data-card]')
    await rows.first().waitFor()
    await page.evaluate(() => document.fonts.ready)
    if (width === 1440) {
      await page.locator('.sb-float [data-nav-id="services"]').click()
      await page.waitForFunction(() => Math.abs(document.querySelector('#services').getBoundingClientRect().top) < 80)
    }
    assert.deepEqual(await rows.evaluateAll(links => links.map(link => link.pathname)),
      [
        '/work/case-studies/site-1', '/work/case-studies/site-7',
        '/work/ghl/jtonecraft', '/work/ghl/reviewguard',
        '/work/case-studies/site-4', '/work/case-studies/site-6',
      ])
    assert.ok(await rows.evaluateAll(links => links.every((link, i) => {
      const rect = link.getBoundingClientRect()
      return (!i || rect.top >= links[i - 1].getBoundingClientRect().bottom - 1)
        && rect.left >= 0 && rect.right <= innerWidth && rect.height >= 44
        && [...link.children].every(child => child.scrollWidth <= child.clientWidth + 1)
    })), 'service text fits and rows never overlap at ' + width)
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await rows.first().focus()
    await page.keyboard.press('Tab')
    assert.ok(await rows.nth(1).evaluate(link => link === document.activeElement && getComputedStyle(link).outlineStyle !== 'none'))
    await page.keyboard.press('Enter')
    await page.waitForURL('**/work/case-studies/site-7')
    await page.locator('.case-study h1').waitFor()
    await page.goBack()
    await rows.first().waitFor()
    for (const [index, project, name] of [[2, 'jtonecraft', 'JToneCraft'], [3, 'reviewguard', 'ReviewGuard']]) {
      await rows.nth(index).click()
      await page.waitForURL('**/work/ghl/' + project)
      assert.equal(await page.locator('.ghl-study h1').textContent(), name)
      const back = page.getByRole('link', { name: 'Back to services' }).first()
      assert.equal(await back.getAttribute('href'), '/#services')
      await back.click()
      await page.waitForURL('**/#services')
      await rows.first().waitFor()
    }
    assert.deepEqual(errors, [])
    await page.close()
    console.log('PASS', width)
  }
} finally {
  await browser.close()
}
