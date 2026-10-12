# PaperPulse 🔴 Live

Trending AI, robotics and Hardware research papers from arXiv, ranked in real time.

## Architecture

```
pages/
  index.jsx          ← Full React UI (dark/light, tabs, bookmarks, chat)
  api/
    papers.js        ← Backend: fetches arXiv XML, parses, scores, returns JSON
styles/
  globals.css        ← Tailwind + custom animations
```

**Backend:** A single Next.js API route (`/api/papers`) queries the free [arXiv API](https://arxiv.org/help/api) across 3 topic categories, parses the XML response with plain regex, computes a recency-weighted score, and returns JSON. No API key required. Results are cached 10 minutes via `Cache-Control`.

**Frontend:** Auto-refreshes every 10 minutes. Manual refresh button. Skeleton loading states. Error banner with retry.

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Live data sources

| Category | arXiv query |
|----------|-------------|
| Robotics | `ti:robot OR ti:robotics OR ti:manipulation OR ti:locomotion` |
| AI (ML, DL, LLMs) | `ti:machine+learning OR ti:deep+learning OR ti:transformer OR ti:LLM` |
| Hardware (GPUs, Accelerators, Chips) | `ti:GPU OR ti:CUDA OR ti:TPU OR ti:ASIC OR ti:chip OR ti:accelerator` |

Scores are computed from paper recency (newer = higher) + a deterministic jitter from the arXiv ID. `delta` reflects ~8% of the score as a "today" gain.

## API

- The website uses the public arXiv API (`export.arxiv.org`).
- Rate limit: 3 req/sec (the 3 parallel queries per refresh match that limit.)
