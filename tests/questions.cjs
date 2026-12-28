const assert = require("node:assert/strict")
const path = require("node:path")
const { pathToFileURL } = require("node:url")
const { chromium } = require("playwright-core")

async function check(browser, width) {
  const page = await browser.newPage({ viewport: {width, height: 900} })
  page.setDefaultTimeout(5000)
  const errors = []
  page.on("pageerror", e => errors.push(e.message))
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", {
    value: {writeText: async text => { window.copied = text }}
  }))
  const file = path.resolve(__dirname, "../plugins/unfoldski/skills/unfoldski/assets/studio/studio.html")
  await page.goto(process.env.STUDIO_URL || pathToFileURL(file).href + "#example")
  const button = page.locator("#questions-b")
  await page.waitForFunction(() => document.querySelector("#questions-b").textContent.includes("2"))
  await page.locator("#pl .tools").getByRole("button", {name:/Comment/}).click()
  await page.locator("#note-t").fill("Check the cutoff.")
  await page.locator("#note-save").click()
  await page.locator('#pl [data-question-part="E"]').click()
  assert.equal(await page.evaluate(() => document.activeElement.dataset.question), "Q2")
  const list = page.locator("#questions")
  assert.equal(await list.locator("[data-question]").count(), 2)
  for (const round of ["Round 1", "Round 2"]) await list.getByRole("heading", {name:round}).waitFor()
  await list.locator('[data-q="Q2"]').fill("Call the customer tomorrow.")
  await list.locator("#questions-edit").click()
  const prompt = await page.evaluate(() => window.copied)
  assert.match(prompt, /Edit/)
  assert.match(prompt, /Check the cutoff/)
  assert.match(prompt, /Q2.*\n.*Call the customer tomorrow\./)
  assert.doesNotMatch(prompt, /Answer Q1/)
  await page.keyboard.press("Escape")
  await page.locator("#impl-b").click()
  assert.doesNotMatch(await page.locator("#impl-warn").textContent(), /never copied/)
  await page.keyboard.press("Escape")
  await page.reload()
  await button.click()
  assert.equal(await list.locator('[data-q="Q2"]').inputValue(), "Call the customer tomorrow.")
  await list.locator('[data-question="Q1"] .accept-recommendation').click()
  await list.locator("#questions-edit").click()
  assert.match(await page.evaluate(() => window.copied), /noon/)
  await page.keyboard.press("Escape")
  await page.locator("#review-b").click()
  await page.locator("#copy-notes").click()
  assert.match(await page.evaluate(() => window.copied), /tomorrow/)
  await page.keyboard.press("Escape")
  for (const action of ["Grill", "Audit"]) {
    await page.locator("#more-b").click()
    await page.locator("#"+action.toLowerCase()+"-b").click()
    await page.locator("#study-copy").click()
    const text = await page.evaluate(() => window.copied)
    assert.ok(text.includes(action) && text.includes("drawing.js"))
    assert.doesNotMatch(text, /I approve/)
    await page.keyboard.press("Escape")
  }
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  assert.deepEqual(errors, [])
  await page.close()
  console.log("Questions passed at width", width)
}

async function checkRevision(browser) {
  const page = await browser.newPage()
  page.setDefaultTimeout(5000)
  const errors = []
  page.on("pageerror", e => errors.push(e.message))
  const root = path.resolve(__dirname, "../plugins/unfoldski/skills/unfoldski/assets")
  const chart = {name:"Orders", current:"flowchart LR\n A[Order] --> B[Deliver]", steps:[]}
  const drawing = {id:"test", title:"Orders", version:"1", charts:[chart], questions:[
    {id:"Q1", text:"Which orders?", chart:"Orders", part:"A->B"},
    {id:"Q2", text:"When?", skipped:true},
    {id:"Q3", text:"Where?", answer:"Home"}
  ]}
  await page.route("https://studio.test/**", route => {
    const file = new URL(route.request().url()).pathname
    if (file === "/studio/index.js") return route.fulfill({contentType:"application/javascript",body:'window.DRAWINGS=["test"];'})
    if (file === "/library/test/drawing.js") return route.fulfill({contentType:"application/javascript",body:"addDrawing("+JSON.stringify(drawing)+")"})
    if (file.startsWith("/studio/")) return route.fulfill({path:path.join(root,file)})
    return route.abort()
  })
  await page.goto("https://studio.test/studio/studio.html")
  await page.locator('[data-question-part="A->B"]').first().click()
  const list = page.locator("#questions")
  await list.locator('[data-q="Q1"]').fill("Paid orders")
  await list.locator("#questions-edit").click()
  const prompt = await page.locator("#questions-prompt").textContent()
  assert.match(prompt, /Paid orders/)
  assert.doesNotMatch(prompt, /Answer Q3/)
  await page.keyboard.press("Escape")
  drawing.version = "2"
  drawing.questions.shift()
  chart.current = "flowchart LR\n A[Paid orders] --> B[Deliver]"
  await page.locator("#refresh").click()
  await page.waitForFunction(() => document.querySelector("#questions-b").textContent.includes("2"))
  await page.locator("#questions-b").click()
  assert.equal(await list.locator('[data-q="Q1"]').count(), 0)
  assert.equal(await list.locator('[data-q="Q2"]').count(), 1)
  assert.doesNotMatch(await list.locator("#questions-prompt").textContent(), /Paid orders/)
  assert.deepEqual(errors, [])
  await page.close()
}

;(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROME})
  try {
    await checkRevision(browser)
    for (const width of [1440,390]) await check(browser,width)
  } finally { await browser.close() }
})().catch(error => { console.error(error); process.exitCode = 1 })
