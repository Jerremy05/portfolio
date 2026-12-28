// Check the About workflow, profile, navigation and credentials.
import { fileURLToPath } from 'node:url'
// Usage: BASE=http://localhost:5190 node scripts/check-about.mjs   (screens -> scripts/out/about/)
import { chromium } from 'playwright'
import { mkdirSync, readFileSync, rmSync } from 'node:fs'

const BASE = process.env.BASE ?? 'http://localhost:5190'
// The site name, read from the identity file, so the page-title checks follow whatever you put there.
const NAME = readFileSync(new URL('../src/content/site.ts', import.meta.url), 'utf8').match(/name: '([^']*)'/)[1]
const OUT = new URL('./out/about/', import.meta.url)
rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })
const shot = (page, name) => page.screenshot({ path: fileURLToPath(new URL(`${name}.png`, OUT)) })

const failures = []
const check = (ok, message) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${message}`)
  if (!ok) failures.push(message)
}

const state = (page) =>
  page.evaluate(() => {
    const section = document.getElementById('about')
    const r = (el) => el.getBoundingClientRect()
    const flow = section.querySelector('.ab-flow')
    const lead = section.querySelector('.ab__lead')
    const order = [...document.querySelectorAll('.app-main__inner > section[id]')].map((s) => s.id)
    return {
      order,
      scrollY: Math.round(scrollY),
      top: Math.round(r(section).top + scrollY),
      navLit: document.querySelector('[data-nav-id="about"]')?.dataset.active === 'true',
      flow: { top: r(flow).top, bottom: r(flow).bottom, left: r(flow).left },
      lead: { bottom: r(lead).bottom, right: r(lead).right },
      opacity: parseFloat(getComputedStyle(flow).opacity),
      lift: new DOMMatrix(getComputedStyle(flow).transform).m42,
      animations: flow.getAnimations().length,
      overflowX: document.documentElement.scrollWidth > innerWidth,
    }
  })

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})

for (const [label, viewport, extra, theme] of [
  ['desk', { width: 1440, height: 900 }, {}, 'dark'],
  ['laptop', { width: 1280, height: 720 }, {}, 'dark'],
  ['desk-light', { width: 1440, height: 900 }, {}, 'light'],
  ['phone', { width: 390, height: 844 }, { isMobile: true, hasTouch: true, deviceScaleFactor: 2 }, 'dark'],
  ['reduced', { width: 1440, height: 900 }, { reducedMotion: 'reduce' }, 'dark'],
]) {
  const phone = label === 'phone'
  const context = await browser.newContext({ viewport, ...extra })
  await context.addInitScript((t) => window === window.top && localStorage.setItem('pv2-theme', t), theme)
  const page = await context.newPage()
  const errors = []
  const bad = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('response', (r) => r.status() >= 400 && bad.push(`${r.status()} ${r.url()}`))
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(1500)

  if (label === 'desk') {
    const head = await page.evaluate(() => ({
      h1: document.querySelectorAll('h1').length,
      h2: document.querySelector('#about h2')?.textContent.trim(),
      ld: [...document.querySelectorAll('#about script[type="application/ld+json"]')].map((s) => s.textContent),
    }))
    check(head.h1 === 1 && head.h2 === `Hi, I'm ${NAME.split(" ")[0]}.`, `Home keeps one h1; About heads with an h2 (${head.h2})`)
    let p = null
    try {
      p = JSON.parse(head.ld[0])['@graph'][0]
    } catch (e) {
      check(false, `Person JSON-LD parses (${e.message})`)
    }
    check(p?.['@type'] === 'Person' && p['@id']?.endsWith('/#person'), 'JSON-LD: the #person node the other pages point at')
    check(!p?.hasCredential && p?.sameAs?.length >= 2, 'Person links to published profiles and omits the placeholder credential')

    await page.click('[data-nav-id="about"]')
    await page.waitForTimeout(2400)
    const s = await state(page)
    const at = s.order.indexOf('about')
    check(s.order[at - 1] === 'services' && s.order[at + 1] === 'contact', `About is the section after Services, before Contact (${s.order.join(', ')})`)
    check(Math.abs(s.scrollY - s.top) < 40, `sidebar About glides Home to the section (scrollY ${s.scrollY}, section ${s.top})`)
    check(s.navLit, 'sidebar About is lit on the section')
  }

  await page.locator('.ab__stage').evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
  const layout = await state(page)
  await shot(page, `${label}-top`)
  check(phone ? layout.flow.top >= layout.lead.bottom : layout.flow.left >= layout.lead.right,
    `${label}: workflow clears the introduction`)
  check(layout.opacity === 1 && !layout.lift && !layout.animations, `${label}: workflow is readable without scrolling`)
  check(await page.locator('.ab-flow li').count() === 3, 'three workflow steps')
  check(await page.locator('.ab-flow a').getAttribute('href') === '/work/case-studies/site-2', 'link to Asana')
  const toolLayout = await page.locator('.tool-shelf').evaluate(el => ({
    groups: el.querySelectorAll('.tool-shelf__group').length,
    tools: [...el.querySelectorAll('.tool-shelf__tools li')].map(item => item.textContent.trim()),
    controls: el.querySelectorAll('button').length,
    overflow: el.scrollWidth > el.clientWidth + 1,
    groupOverflow: [...el.querySelectorAll('.tool-shelf__group')].some(group => group.scrollWidth > group.clientWidth + 1),
  }))
  check(toolLayout.groups === 4 && toolLayout.tools.length === 15 &&
    new Set(toolLayout.tools).size === 15, `${label}: four groups with 15 distinct tools`)
  check(toolLayout.controls === 0 && !toolLayout.overflow && !toolLayout.groupOverflow,
    `${label}: tools are all visible without carousel controls or horizontal overflow`)
  await page.locator('.tool-shelf').evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await shot(page, `${label}-tools`)
  await page.locator('#about .ab__creds').evaluate(el => el.scrollIntoView({ behavior: 'instant' }))
  await page.locator('#about .ab__cred-preview').evaluateAll(images => Promise.all(images.map(i => i.decode())))
  await page.waitForTimeout(1000)
  await shot(page, `${label}-below`)
  const imgs = await page.evaluate(() => [...document.querySelectorAll('#about img')].filter((i) => i.getClientRects().length > 0 && !(i.complete && i.naturalWidth > 0)).map((i) => i.src))
  check(imgs.length === 0, `${label}: every tool key and every shown badge load (the other theme's copy is hidden)${imgs.length ? ` (broken: ${imgs.join(', ')})` : ''}`)
  const s = await state(page)
  check(!s.overflowX, `${label}: no sideways page scroll`)
  check(errors.length === 0, `${label}: no page errors${errors.length ? ` (${errors.join(' | ')})` : ''}`)
  check(bad.length === 0, `${label}: no 4xx/5xx responses${bad.length ? ` (${bad.join(', ')})` : ''}`)
  await context.close()
}

await browser.close()
console.log(failures.length ? `\n${failures.length} failed` : '\nall passed')
process.exit(failures.length ? 1 : 0)
