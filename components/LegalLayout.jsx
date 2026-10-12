import Head from "next/head";
import Link from "next/link";
import { ArrowLeft, Radio } from "lucide-react";

export default function LegalLayout({ title, summary, children }) {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <Head><title>{title} | PaperPulse.ai</title></Head>
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3" aria-label="Back to PaperPulse">
            <span className="h-9 w-9 rounded-xl bg-gradient-to-br from-cyan-500 via-indigo-500 to-emerald-500 flex items-center justify-center"><Radio className="h-5 w-5 text-white" /></span>
            <span className="text-lg font-semibold tracking-tight">PaperPulse<span className="text-indigo-400">.ai</span></span>
          </Link>
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-zinc-100 transition-colors"><ArrowLeft className="h-4 w-4" /> Back to papers</Link>
        </div>
      </header>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <p className="text-xs uppercase tracking-[0.2em] font-medium text-cyan-400">PaperPulse.ai</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-400">{summary}</p>
        <p className="mt-4 text-xs text-zinc-500">Last updated: October 12, 2026</p>
        <div className="mt-10 space-y-8 text-sm leading-7 text-zinc-400">{children}</div>
        <footer className="mt-14 pt-6 border-t border-zinc-800 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-400"><Link href="/privacy" className="hover:text-cyan-300">Privacy</Link><Link href="/terms" className="hover:text-cyan-300">Terms &amp; Disclaimer</Link><Link href="/about" className="hover:text-cyan-300">About</Link></footer>
      </article>
    </main>
  );
}
