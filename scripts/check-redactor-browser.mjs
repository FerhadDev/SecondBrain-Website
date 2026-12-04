import assert from "node:assert/strict"
import fs from "node:fs/promises"
import { withLocalBrowser } from "./lib/local-browser.mjs"

await withLocalBrowser("public", async ({ origin, send, evaluate, until, delay }) => {
  await send("Page.addScriptToEvaluateOnNewDocument", { source: `window.redactorErrors=[];
    addEventListener('error',e=>redactorErrors.push(e.message));
    addEventListener('unhandledrejection',e=>redactorErrors.push(String(e.reason)));
    const original=console.error;console.error=(...a)=>{redactorErrors.push(a.map(String).join(' '));original.apply(console,a)};` })
  await send("Page.navigate", { url: origin + "/brain/projects/team/redactor" })
  await until("document.readyState==='complete' && document.querySelector('.redactor')")
  assert.equal(await evaluate("document.querySelectorAll('h1').length"), 1)
  assert.equal(await evaluate("document.querySelectorAll('.redactor-gallery img').length"), 3)
  assert.equal(await evaluate("document.querySelectorAll('.redactor video').length"), 1)
  assert.equal(await evaluate("/TO FILL|Information still needed/.test(document.querySelector('.redactor').textContent)"), false)
  assert(await evaluate("document.querySelector('#redactor-contributions').textContent.includes('co-led')"))
  assert.equal(await evaluate("document.querySelector('#redactor-lessons')"), null)
  await evaluate("Promise.all(Array.from(document.querySelectorAll('.redactor img')).map(i=>{i.loading='eager';return i.decode()}))")
  const cover = await evaluate("document.querySelector('.redactor-hero-art img').src")
  assert(cover.includes("20261204165656"))
  for (const width of [1440, 390, 320]) {
    await send("Emulation.setDeviceMetricsOverride", { width, height: 950, deviceScaleFactor: 1, mobile: false })
    await delay(100)
    assert.equal(await evaluate("document.documentElement.scrollWidth>innerWidth"), false, "Overflow at " + width)
    await evaluate(`(()=>{const p=document.createElement('p');p.id='redactor-contrast-probe';p.innerHTML='<a href="#redactor-contributions">Link</a> <strong>Strong text</strong> <em>Emphasis</em>';document.querySelector('.redactor-paper').append(p)})()`)
    const contrast = await evaluate(`(()=>{
      const luminance=c=>{const a=c.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*a[0]+.7152*a[1]+.0722*a[2]};
      // The darkest parchment inset color is a conservative bound for the texture.
      const background=luminance([200,179,139]);
      const samples=Array.from(document.querySelectorAll('.redactor-paper p,.redactor-paper li,.redactor-paper h2,.redactor-paper h3,.redactor-paper a,.redactor-paper strong,.redactor-paper em')).map(e=>{
        const color=getComputedStyle(e).color,foreground=luminance(color.match(/[\\d.]+/g).slice(0,3).map(Number));
        return {tag:e.tagName,color,ratio:(Math.max(background,foreground)+.05)/(Math.min(background,foreground)+.05)};
      });return {minimum:Math.min(...samples.map(s=>s.ratio)),samples};
    })()`)
    assert(contrast.minimum >= 4.5, "Parchment WCAG AA contrast at " + width + ": " + JSON.stringify(contrast))
    assert.equal(await evaluate("getComputedStyle(document.querySelector('#redactor-contributions li')).color"), "rgb(48, 33, 22)")
    await evaluate("document.querySelector('#redactor-contrast-probe').remove()")
    assert(await evaluate(`(async()=>{for(const i of document.querySelectorAll('.redactor img')){
      i.scrollIntoView({behavior:'instant'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      const b=i.getBoundingClientRect();if(!i.naturalWidth||Math.abs(b.width/b.height-i.naturalWidth/i.naturalHeight)>.03)return false;
    }return true})()`), "Original image ratios at " + width)
    await evaluate("window.scrollTo({top:0,behavior:'instant'})")
    const screenshot = await send("Page.captureScreenshot", { format: "png" })
    await fs.mkdir(".quartz/redactor-preview", { recursive: true })
    await fs.writeFile(`.quartz/redactor-preview/${width}.png`, Buffer.from(screenshot.data, "base64"))
    await evaluate("document.querySelector('#redactor-contributions').scrollIntoView({behavior:'instant'})")
    const contributionsShot = await send("Page.captureScreenshot", { format: "png" })
    await fs.writeFile(`.quartz/redactor-preview/contributions-${width}.png`, Buffer.from(contributionsShot.data, "base64"))
    console.log("Parchment computed-color contrast at " + width + "px: minimum " + contrast.minimum.toFixed(2) + ":1; body rgb(48, 33, 22)")
  }
  for (const href of await evaluate("Array.from(document.querySelectorAll('.redactor a')).map(a=>a.href)")) {
    const url = new URL(href)
    if (url.hash) assert(await evaluate(`!!document.getElementById(${JSON.stringify(url.hash.slice(1))})`))
    else assert.equal((await fetch(href)).status, 200, href)
  }
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 })
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 })
  await evaluate("document.querySelector('.redactor-gallery a').focus()")
  assert(await evaluate("document.activeElement.matches(':focus-visible')"))
  const v = "document.querySelector('.redactor video')"
  assert(await evaluate(v + ".controls && " + v + ".playsInline && !" + v + ".autoplay"))
  assert.equal(await evaluate(v + ".poster"), cover)
  await evaluate(v + ".scrollIntoView({behavior:'instant'});" + v + ".play()", { userGesture: true })
  await until(v + ".currentTime>0 && !" + v + ".paused")
  assert(await evaluate(v + ".videoWidth>0 && !" + v + ".error"))
  await send("Page.bringToFront")
  await send("Emulation.clearDeviceMetricsOverride")
  await evaluate(v + ".requestFullscreen()", { userGesture: true })
  await until("document.fullscreenElement!==null")
  await evaluate("document.exitFullscreen();" + v + ".pause()")
  const index = await (await fetch(origin + "/static/contentIndex.json")).json()
  assert(!/TO FILL|Information still needed|What was playable/.test(index["brain/projects/team/redactor"].content ?? ""))
  await send("Page.navigate", { url: origin + "/" })
  await until("!!document.querySelector('.project-card')")
  assert.equal(await evaluate("Array.from(document.querySelectorAll('.project-card')).find(c=>c.querySelector('h3')?.textContent==='Redactor').querySelector('img').src"), cover)
  assert.deepEqual(await evaluate("window.redactorErrors"), [])
  console.log("Passed: Redactor 3 original screenshots/full-size links, native video playback/fullscreen/poster, source credits, no draft prompts in page/search, desktop/390/320px, keyboard focus, homepage cover, no console errors.")
})
