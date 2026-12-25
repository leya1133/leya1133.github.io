// Run with Playwright available on the Node module path.
const { chromium } = require('playwright')
const fs = require('node:fs')
const { pathToFileURL, fileURLToPath } = require('node:url')
const assert = require('node:assert/strict')

async function check() {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text())
    })
    for (const width of [1440, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 850 })
      for (const file of fs.readdirSync('.').filter(x => x.endsWith('.html'))) {
        await page.goto(pathToFileURL(file).href)
        if (file === 'index.html') {
          await page.locator('#language').click()
          assert.equal(await page.locator('html').getAttribute('lang'), 'en')
          await page.goBack()
          if (width === 1440) {
            const [download] = await Promise.all([page.waitForEvent('download'), page.click('[download]')])
            assert.deepEqual(fs.readFileSync(await download.path()), fs.readFileSync('Layan_CV_2026.pdf'))
          }
        }
        const theme = page.locator('#theme')
        const before = await theme.getAttribute('aria-pressed')
        await theme.click()
        assert.notEqual(await theme.getAttribute('aria-pressed'), before)
        const result = await page.evaluate(async () => {
          document.querySelectorAll('details').forEach(item => { item.open = true })
          await Promise.all(Array.from(document.images, img => { img.loading = 'eager'; return img.decode() }))
          return { width: document.documentElement.scrollWidth,
            links: Array.from(document.links, a => a.href).filter(url => url.startsWith('file:')) }
        })
        assert.ok(result.width <= width, file + ' overflow at ' + width)
        for (const url of result.links) {
          const target = fileURLToPath(url)
          assert.ok(fs.existsSync(target), url)
          const hash = new URL(url).hash.slice(1)
          if (hash) assert.ok(fs.readFileSync(target, 'utf8').includes('id="' + hash + '"'), url)
        }
      }
      console.log(width, 'OK')
    }
    await page.emulateMedia({reducedMotion:'reduce'})
    for (const width of [390, 1440]) {
      await page.setViewportSize({width,height:850})
      await page.goto(pathToFileURL('index.html').href)
      await page.click('.explore')
      const dial = await page.locator('.dial svg').boundingBox()
      await page.mouse.click(dial.x + dial.width * .84, dial.y + dial.height / 2)
      assert.equal(await page.inputValue('#theta'), '90')
      for (const [i,id] of ['research','kuayz','deneyim','projeler','sertifikalar'].entries()) {
        await page.click('[data-part=' + id + ']')
        if (i === 0 || i === 4) await page.locator('#theta').press(i ? 'End' : 'Home')
        await page.click('#measure')
        await page.waitForSelector('#'+id+':visible')
        await page.waitForSelector('#reading:visible')
        assert.equal(await page.locator('main section:visible').count(),1)
        if (!i || i === 4) assert.ok((await page.textContent('#reading')).includes(i ? '|1⟩':'|0⟩'))
        await page.click('#reading a')
      }
      await page.click('#all')
      assert.equal(await page.locator('main section:visible').count(),5)
      console.log('Qubit',width,'OK')
    }
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
}
check()
