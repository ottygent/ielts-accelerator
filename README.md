# IELTS Accelerator

A fast-feedback IELTS Academic practice playground built with React, TypeScript and Node. It converts evidence-backed preparation patterns into narrow, timed practice loops: attempt → diagnose → repair → retest.

## Features

- Adaptive seven-session plan and target-band control
- Listening lab with original browser-voiced material, correction/number distractors and delayed transcript
- Reading lab with original passage, instant evidence and trap explanations
- Writing Task 2 studio with timer, planner, editor and criterion-level coaching
- Speaking Part 2 recorder, playback, transcript and language feedback
- Contextual academic collocation drills
- Persistent error log, XP and progress in local storage
- OpenAI-compatible feedback API kept on the Node server
- Deterministic offline demo mode
- Responsive desktop/mobile UI

## Run

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Frontend: `http://localhost:5173`  
API: `http://localhost:4180`

For a production build:

```bash
pnpm build
IELTS_DEMO=1 pnpm start
```

Then open `http://localhost:4180`.

## OpenAI-compatible provider

```env
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_API_KEY=your-key
OPENAI_MODEL=gpt-4.1-mini
PORT=4180
IELTS_DEMO=0
```

Any provider implementing `POST /chat/completions` with the standard `choices[0].message.content` response can be used. The browser never receives the API key. Set `IELTS_DEMO=1` or leave the key empty for deterministic local feedback.

## Quality gates

```bash
pnpm test
pnpm typecheck
pnpm build
```

## Research

See [`RESEARCH.md`](RESEARCH.md) for official IELTS scoring anchors, learning-science evidence, product inferences, limitations and source URLs.

## Important

This is an independent practice tool, not an official IELTS product. Automated band estimates are formative approximations, not official scores. Transcript-only feedback cannot assess pronunciation.
