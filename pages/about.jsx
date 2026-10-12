import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, Radio, Sigma } from "lucide-react";

const REPOSITORY_URL = "https://github.com/IshitaBhatt486/paper-pulse";

function Section({ icon: Icon, title, children }) {
  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-7 shadow-xl shadow-black/10">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-9 w-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 flex items-center justify-center">
          <Icon className="h-4 w-4" />
        </div>
        <h2 className="text-lg font-semibold text-zinc-100">{title}</h2>
      </div>
      <div className="text-sm leading-7 text-zinc-400">{children}</div>
    </section>
  );
}

export default function About() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-28 -left-24 h-96 w-96 rounded-full blur-3xl bg-cyan-600/10" />
        <div className="absolute top-1/3 -right-24 h-96 w-96 rounded-full blur-3xl bg-violet-600/10" />
      </div>

      <header className="relative border-b border-zinc-800 bg-zinc-950/70 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group" aria-label="Back to PaperPulse">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-cyan-500 via-indigo-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Radio className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-semibold tracking-tight">PaperPulse<span className="text-indigo-400">.ai</span></span>
          </Link>
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-zinc-100 transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to papers
          </Link>
        </div>
      </header>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <p className="text-xs uppercase tracking-[0.2em] font-medium text-cyan-400">About PaperPulse</p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight">A transparent pulse on new research.</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400">
          PaperPulse surfaces recently submitted papers in robotics, AI, and hardware, then ranks them with a simple, reproducible freshness-based signal.
        </p>

        <div className="mt-10 space-y-5">
          <Section icon={Radio} title="Sources">
            <p>
              Paper metadata comes from the public <a className="text-cyan-400 hover:text-cyan-300 underline underline-offset-4" href="https://arxiv.org/help/api" target="_blank" rel="noreferrer">arXiv API <ExternalLink className="inline h-3.5 w-3.5" /></a>.
              Each refresh searches paper titles for three themes: Robotics (robots, manipulation, locomotion, embodied AI); AI (machine learning, deep learning, neural networks, transformers, and LLMs); and Hardware (GPUs, CUDA, TPUs, ASICs, chips, and accelerators).
            </p>
            <p className="mt-3">Results are cached for 10 minutes to be respectful of arXiv&apos;s service and to keep the feed responsive.</p>
          </Section>

          <Section icon={Sigma} title="How scores are calculated">
            <p>
              Scores are a popularity-style ranking signal, not citation counts or a measure of paper quality. Every paper starts with a recency score: <code className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-200">max(100, round(10,000 / (days since publication + 1)))</code>.
            </p>
            <p className="mt-3">
              A small deterministic offset (0–1,999), derived from the arXiv identifier, is added to make ties stable. Newer papers therefore tend to rank higher, while the same paper keeps a consistent tie-breaker. The displayed daily change is an illustrative value of roughly 8% of the score plus 50.
            </p>
          </Section>

          <Section icon={Github} title="Open source">
            <p>PaperPulse is available on GitHub. Browse the source, inspect the queries and scoring code, or contribute improvements.</p>
            <a
              href={REPOSITORY_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-sm font-medium text-zinc-100 hover:bg-zinc-700 transition-colors"
            >
              <Github className="h-4 w-4" /> View the repository <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Section>
        </div>
      </div>
    </main>
  );
}
