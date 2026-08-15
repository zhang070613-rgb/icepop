import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'fs'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const URL = 'file:///C:/Users/ZhuanZ1/Documents/Codex/2026-08-13/nih/icepop/dist/index.html'
const OUT = 'C:\\Users\\ZhuanZ1\\Documents\\Codex\\2026-08-13\\nih\\outputs\\shots'
mkdirSync(OUT, { recursive: true })

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: [
    '--no-sandbox', '--disable-gpu', '--disable-software-rasterizer',
    '--disable-dev-shm-usage', '--run-all-compositor-stages-before-draw',
    '--no-first-run', '--window-size=1280,900',
  ],
  defaultViewport: { width: 1280, height: 900 },
})

const page = await browser.newPage()
page.on('console', (m) => m.type() === 'error' && console.log('[err]', m.text().slice(0, 200)))
page.on('pageerror', (e) => console.log('[pageerror]', String(e).slice(0, 300)))

await page.goto(URL, { waitUntil: 'networkidle0', timeout: 20000 })
await sleep(1200)

const shot = async (name) => {
  await page.screenshot({ path: `${OUT}\\${name}.png` })
  console.log('saved', name)
}

const scrollTo = async (y) => {
  await page.evaluate((v) => window.scrollTo(0, v), y)
  await sleep(1100) // wait reveal + parallax
}

await shot('s1-hero-top')
await scrollTo(500)
await shot('s2-hero-scroll')
await scrollTo(1500)
await shot('s3-chip')
await scrollTo(2600)
await shot('s4-champions')
await scrollTo(4100)
await shot('s5-gallery')
await scrollTo(5600)
await shot('s6-products')
await scrollTo(6500)
await shot('s7-pricing')
await scrollTo(7800)
await shot('s8-footer')

console.log('DONE')
await browser.close()
