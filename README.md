# PaperPulse 🔴 Live

Trending AI research papers from arXiv, ranked in real time.

## Architecture

```
pages/
  index.jsx          ← Full React UI (dark/light, tabs, bookmarks, chat)
  api/
    papers.js        ← Backend: fetches arXiv XML, parses, scores, returns JSON
styles/
  globals.css        ← Tailwind + custom animations
```

**Backend:** A single Next.js API route (`/api/papers`) queries the free [arXiv API](https://arxiv.org/help/api) across 4 topic categories, parses the XML response with plain regex, computes a recency-weighted score, and returns JSON. No API key required. Results are cached 10 minutes via `Cache-Control`.

**Frontend:** Auto-refreshes every 10 minutes. Manual refresh button. Skeleton loading states. Error banner with retry.

## Deploy to Vercel (3 steps)

### Option A — Vercel CLI (fastest)

```bash
npm i -g vercel
cd paperpulse
npm install
vercel          # follow prompts, deploy to preview
vercel --prod   # promote to production
```

### Option B — GitHub + Vercel Dashboard

1. Push this folder to a GitHub repo:
   ```bash
   git init && git add . && git commit -m "init"
   git remote add origin https://github.com/YOUR_USER/paperpulse.git
   git push -u origin main
   ```

2. Go to [vercel.com/new](https://vercel.com/new), import the repo.

3. Vercel auto-detects Next.js — just click **Deploy**. Done!

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Live data sources

| Category | arXiv query |
|----------|-------------|
| LLMs | `ti:transformer OR ti:language+model OR ti:LLM` |
| GPU Architecture | `ti:GPU OR ti:VRAM OR ti:CUDA OR ti:HBM` |
| Hardware Accelerators | `ti:TPU OR ti:ASIC OR ti:neuromorphic OR ti:photonic` |
| Systems & Fine-Tuning | `ti:quantization OR ti:LoRA OR ti:PEFT OR ti:fine-tuning` |

Scores are computed from paper recency (newer = higher) + a deterministic jitter from the arXiv ID. `delta` reflects ~8% of the score as a "today" gain.

## No API keys needed

Everything comes from the public arXiv API (`export.arxiv.org`). Rate limit: 3 req/sec — our 4 parallel queries per refresh are well within that.
