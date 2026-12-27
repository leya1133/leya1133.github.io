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
        if(file.startsWith('index')){
          const sizes=await page.locator('main .print img,main .portrait').evaluateAll(nodes=>
            [...new Set(nodes.map(el=>el.offsetWidth+'x'+el.offsetHeight))])
          assert.equal(sizes.length,1,file+' '+width+' '+sizes.join(','))
        }
        const theme = page.locator('#theme')
        const before = await theme.getAttribute('aria-pressed')
        await theme.click()
        assert.notEqual(await theme.getAttribute('aria-pressed'), before)
        const result = await page.evaluate(async () => {
          document.querySelectorAll('details').forEach(item => { item.open = true })
          await Promise.all(Array.from(document.querySelectorAll('img[src]'), img => { img.loading = 'eager'; return img.decode() }))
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
      await page.locator('#machine').scrollIntoViewIfNeeded()
      await page.waitForSelector('.assembly canvas')
      const motion=page.locator('#motion')
      assert.equal(await motion.getAttribute('aria-pressed'),'true')
      await motion.click()
      assert.equal(await motion.getAttribute('aria-pressed'),'false')
      await motion.click()
      for (const [i,id] of ['research','kuayz','deneyim','projeler','sertifikalar','iletisim'].entries()) {
        const row = page.locator('.layers a').nth(i)
        await row.click({position:{x:50,y:20}})
        assert.equal(new URL(page.url()).hash, '#'+id)
        assert.equal(await page.locator('main section:visible').count(),5)
        await page.click(':target .hub')
      }
      await page.click('.layers a:first-child')
      const ids=['research','kuayz','deneyim','projeler','sertifikalar','iletisim']
      for (const dir of [1,-1]) {
        for(let i=0;i<ids.length;i++){
          const links=page.locator(':target > .pager [data-step="'+dir+'"]')
          await links.click()
          assert.equal(new URL(page.url()).hash, '#'+ids[(ids.length+dir*(i+1))%ids.length])
        }
      }
      await page.click(':target .hub')
      assert.equal(await page.locator('main section:visible').count(),5)
      assert.equal(await page.locator('.layers span').count(),6)
      await page.locator('.kuayz-gallery .print').first().click()
      await page.locator('#viewer img').evaluate(img => img.decode())
      await page.keyboard.press('Escape')
      assert.equal(await page.locator('dialog:visible').count(),0)
      console.log('Layers',width,'OK')
    }
﻿    for(const [file,width] of [['index.html',320],['index-en.html',1440]]) {
      await page.setViewportSize({width,height:800})
      await page.goto(pathToFileURL(file).href)
      assert.equal(await page.locator('.angle-panel').count(),6)
      let total=0
      for(const id of ['research','kuayz','deneyim','projeler','sertifikalar','iletisim']){
        await page.evaluate(key=>{location.hash=key},id)
        const panel=page.locator('#'+id+' .angle-panel')
        assert.equal(await panel.isVisible(),false)
        await page.locator('#'+id+' .try-angle').click()
        await panel.waitFor({state:'visible'})
        const size=1+Number(await panel.locator('input').getAttribute('max'))
        const titles=new Set()
        for(let i=0;i<size;i++){
          const title=await panel.locator('.preview').textContent()
          titles.add(title)
          await panel.locator('.measure').evaluate(button=>button.click())
          const modal=page.locator('.discovery[open]')
          assert.ok((await modal.locator('.result-bar').textContent()).includes(title))
          const overflow=await modal.evaluate(el=>Math.max(el.scrollWidth-el.clientWidth,document.documentElement.scrollWidth-innerWidth))
          assert.ok(overflow<2,file+' '+id+' '+title+' '+overflow)
          await modal.evaluate(el=>el.close())
          await panel.locator('.advance').evaluate(button=>button.click())
        }
        assert.equal(titles.size,size,id)
        total+=size
      }
      console.log(file,total,'angles OK')
    }
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
}
check()
