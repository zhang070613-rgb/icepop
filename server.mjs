import http from 'node:http'
import { ProxyAgent, fetch as undiciFetch } from 'undici'
import { readFileSync, existsSync, createReadStream } from 'node:fs'
import { extname, join, resolve } from 'node:path'

function loadLocalEnv() {
  for (const file of [resolve('.env.local'), resolve('../.env.local')]) {
    if (!existsSync(file)) continue
    for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/)
      if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '')
    }
  }
}
loadLocalEnv()

const port = Number(process.env.ICEPOP_PORT || 8787)
const dist = resolve('dist')
const proxyDispatcher = new ProxyAgent(process.env.HTTPS_PROXY || 'http://127.0.0.1:7890')
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon' }
const allowedActions = new Set(['idle', 'spin', 'focus', 'explode', 'freeze'])
const allowedFlavors = new Set(['scarlet', 'aqua', 'violet', 'lime'])

async function askIce(message) {
  if (!process.env.OPENAI_API_KEY) throw new Error('OPENAI_API_KEY is not configured')
  const body = {
    model: process.env.ICEPOP_MODEL || 'gpt-4.1-mini',
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: `You are Ice Pop's product intelligence. Convert a user's Chinese or English natural-language instruction into a response that controls a premium 3D ice-pop model. Return only JSON in this schema: {"reply":"a Chinese response no longer than 45 characters","action":"idle|spin|focus|explode|freeze","flavor":"scarlet|aqua|violet|lime"}. Understand rotation, close-up, energy, ice crystals, flavors and colors. Do not use markdown.` },
      { role: 'user', content: message.slice(0, 800) },
    ],
    temperature: 0.65,
  }
  const response = await undiciFetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST', dispatcher: proxyDispatcher,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify(body),
  })
  if (!response.ok) throw new Error(`OpenAI ${response.status}: ${(await response.text()).slice(0, 160)}`)
  const payload = await response.json()
  const raw = payload.choices?.[0]?.message?.content || '{}'
  const parsed = JSON.parse(raw)
  return { reply: String(parsed.reply || '????'), action: allowedActions.has(parsed.action) ? parsed.action : 'focus', flavor: allowedFlavors.has(parsed.flavor) ? parsed.flavor : 'scarlet' }
}

http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host}`)
  if (url.pathname === '/api/ice' && req.method === 'POST') {
    let body = ''
    req.on('data', chunk => { body += chunk; if (body.length > 20_000) req.destroy() })
    req.on('end', async () => {
      try {
        const message = JSON.parse(body).message
        if (typeof message !== 'string' || !message.trim()) throw new Error('message is required')
        const result = await askIce(message)
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
        res.end(JSON.stringify(result))
      } catch (error) {
        res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' })
        res.end(JSON.stringify({ error: error instanceof Error ? `${error.message}${error.cause ? `: ${error.cause.message}` : ''}` : 'AI request failed' }))
      }
    })
    return
  }
  const normalized = url.pathname === '/' ? '/index.html' : url.pathname
  const file = join(dist, normalized)
  if (!file.startsWith(dist) || !existsSync(file)) { res.writeHead(404); res.end('Not found'); return }
  res.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream' })
  createReadStream(file).pipe(res)
}).listen(port, () => console.log(`Ice Pop production server: http://127.0.0.1:${port}`))
