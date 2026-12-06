// Prints resume-v2.html to PDF with headless Edge (no dependencies).
// Usage: node resume/print.mjs  -> resume/Vanjarapu_DamodaraRao_Resume.pdf and public/Vanjarapu_DamodaraRao_Resume.pdf
import { spawn, spawnSync } from 'node:child_process'
import { writeFileSync, mkdtempSync, copyFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url))
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const port = 9800 + Math.floor(Math.random() * 100)
const p = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(path.join(tmpdir(), 'cdp-'))}`, 'about:blank'], { stdio: 'ignore' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
let t
for (let i = 0; i < 50 && !t; i++) { await sleep(200); try { t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page') } catch {} }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r))
let id = 0; const pend = new Map()
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id) } }
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })
await send('Page.enable')
await send('Page.navigate', { url: pathToFileURL(path.join(here, 'resume-v2.html')).href })
await sleep(1500)
const h = await send('Runtime.evaluate', { expression: 'document.body.scrollHeight / 96', returnByValue: true })
console.log('content height (in):', h.result.result.value.toFixed(2), '(about 10.2 in fits on each page)')
const r = await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 })
const out = path.join(here, 'Vanjarapu_DamodaraRao_Resume.pdf')
writeFileSync(out, Buffer.from(r.result.data, 'base64'))
copyFileSync(out, path.join(here, '../public/Vanjarapu_DamodaraRao_Resume.pdf'))
console.log('written', out)
try { const b = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); const bw = new WebSocket(b.webSocketDebuggerUrl); await new Promise((r) => (bw.onopen = r)); bw.send(JSON.stringify({ id: 1, method: 'Browser.close' })); await sleep(400) } catch {}
spawnSync('taskkill', ['/pid', String(p.pid), '/T', '/F'], { stdio: 'ignore' })
process.exit(0)
