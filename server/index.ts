import express from 'express'
import { readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { demoFeedback, feedbackSystemPrompt, feedbackUserPrompt, validateFeedbackRequest, type CoachFeedback } from './feedback.js'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')

async function loadEnv() {
  try {
    const text = await readFile(resolve(root, '.env'), 'utf8')
    for (const line of text.split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*)\s*$/)
      if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '')
    }
  } catch { /* optional */ }
}
await loadEnv()

const app = express()
app.use(express.json({ limit: '100kb' }))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, mode: process.env.IELTS_DEMO === '1' || !process.env.OPENAI_API_KEY ? 'demo' : 'provider', model: process.env.OPENAI_MODEL ?? 'gpt-4.1-mini' })
})

function unwrapJson(text: string): CoachFeedback {
  const clean = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')
  const start = clean.indexOf('{')
  const end = clean.lastIndexOf('}')
  if (start < 0 || end <= start) throw new Error('Provider did not return JSON')
  return JSON.parse(clean.slice(start, end + 1)) as CoachFeedback
}

app.post('/api/feedback', async (req, res) => {
  try {
    const input = validateFeedbackRequest(req.body)
    if (process.env.IELTS_DEMO === '1' || !process.env.OPENAI_API_KEY) return res.json(demoFeedback(input))
    const base = (process.env.OPENAI_BASE_URL ?? 'https://api.openai.com/v1').replace(/\/$/, '')
    const response = await fetch(`${base}/chat/completions`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL ?? 'gpt-4.1-mini', temperature: 0.2, messages: [{ role: 'system', content: feedbackSystemPrompt() }, { role: 'user', content: feedbackUserPrompt(input) }] }),
      signal: AbortSignal.timeout(90_000),
    })
    const body = await response.text()
    if (!response.ok) throw new Error(`Provider returned HTTP ${response.status}: ${body.slice(0, 180)}`)
    const payload = JSON.parse(body) as { choices?: Array<{ message?: { content?: string } }> }
    res.json(unwrapJson(payload.choices?.[0]?.message?.content ?? ''))
  } catch (error) {
    res.status(400).json({ error: error instanceof Error ? error.message : 'Feedback failed' })
  }
})

const dist = resolve(root, 'dist')
if (existsSync(dist)) {
  app.use(express.static(dist))
  app.use((_req, res) => res.sendFile(resolve(dist, 'index.html')))
}

const port = Number(process.env.PORT ?? 4180)
app.listen(port, () => console.log(`IELTS Accelerator running at http://localhost:${port}`))
