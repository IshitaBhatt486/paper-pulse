import React, { useState, useMemo, useEffect, useRef, useCallback } from "react";
import {
  Sparkles, Sun, Moon, Bookmark, BookmarkCheck, Share2,
  MessageSquare, Github, ExternalLink, Flame, ArrowUp,
  X, Send, ChevronRight, Cpu, Zap, Layers, Lightbulb,
  Check, Radio, RefreshCw, AlertCircle,
} from "lucide-react";

/* ----------------------------------------------------------------------- */
/* constants                                                                */
/* ----------------------------------------------------------------------- */

const TABS = [
  { id: "all",      label: "All Topics" },
  { id: "llm",      label: "Large Language Models" },
  { id: "gpu",      label: "GPU Architecture & VRAM" },
  { id: "hardware", label: "Hardware Accelerators" },
  { id: "systems",  label: "Systems & Fine-Tuning" },
];

const CATEGORY_META = {
  llm:      { name: "LLMs",               icon: Sparkles, text: "text-cyan-400",    chipBg: "bg-cyan-500/10",    chipBorder: "border-cyan-500/30",    grad: "from-cyan-500 to-blue-500" },
  gpu:      { name: "GPU Architecture",    icon: Cpu,      text: "text-indigo-400",  chipBg: "bg-indigo-500/10",  chipBorder: "border-indigo-500/30",  grad: "from-indigo-500 to-violet-500" },
  hardware: { name: "Hardware Accelerators",icon: Zap,     text: "text-fuchsia-400", chipBg: "bg-fuchsia-500/10", chipBorder: "border-fuchsia-500/30", grad: "from-fuchsia-500 to-pink-500" },
  systems:  { name: "Systems & PEFT",      icon: Layers,   text: "text-emerald-400", chipBg: "bg-emerald-500/10", chipBorder: "border-emerald-500/30", grad: "from-emerald-500 to-teal-500" },
};

/* ----------------------------------------------------------------------- */
/* helpers                                                                  */
/* ----------------------------------------------------------------------- */

function formatK(n) {
  if (n >= 1000) {
    const v = Math.round((n / 1000) * 10) / 10;
    return `${v}`.replace(/\.0$/, "") + "k";
  }
  return String(n);
}

function buildSnippet(paper, rank) {
  return [
    `#${rank} — ${paper.title}`,
    "",
    "Key questions this paper answers:",
    ...paper.questions.map((q) => `- ${q}`),
    "",
    `arXiv: https://arxiv.org/abs/${paper.arxivId}`,
  ].join("\n");
}

function mockReply(paper, text) {
  const lower = text.toLowerCase();
  if (lower.includes("summar")) return `Here's the gist: ${paper.eli5}`;
  if (lower.includes("limitation") || lower.includes("weak") || lower.includes("downside"))
    return "The authors acknowledge the gains come with engineering caveats: custom kernels, specialized hardware, or training tricks not yet battle-tested at production scale. Treat the headline numbers as a strong early signal, not a guaranteed drop-in.";
  if (lower.includes("compar") || lower.includes("prior") || lower.includes("versus") || lower.includes(" vs"))
    return "Versus prior work, the headline win is efficiency: comparable or better quality at meaningfully lower memory and compute cost, traced back to the architectural change itself—not extra training data.";
  const match = paper.questions.find((q) =>
    lower.includes(q.toLowerCase().split(" ").slice(0, 4).join(" "))
  );
  if (match) return `Good question — that's central to this paper. Short version: ${paper.eli5.split(". ").slice(0, 2).join(". ")}.`;
  return `Right in this paper's wheelhouse. The core idea: ${paper.eli5}`;
}

/* ----------------------------------------------------------------------- */
/* paper card                                                               */
/* ----------------------------------------------------------------------- */

function PaperCard({ paper, rank, isDark, T, isBookmarked, eli5, copied, onToggleBookmark, onToggleEli5, onShare, onDiscuss, style }) {
  const meta = CATEGORY_META[paper.category];
  const Icon = meta.icon;

  return (
    <article
      style={style}
      className={`pp-card group relative rounded-2xl border p-5 sm:p-6 backdrop-blur-sm transition-colors duration-300 ${T.card}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2.5 min-w-0 flex-wrap">
          <div className={`flex-shrink-0 h-9 w-9 rounded-lg bg-gradient-to-br ${meta.grad} flex items-center justify-center text-xs font-bold text-white shadow-md`}>
            #{rank}
          </div>
          <div className={`flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-md border ${meta.chipBg} ${meta.chipBorder} ${meta.text}`}>
            <Icon className="h-3 w-3" />{meta.name}
          </div>
          {rank <= 3 && (
            <span className="hidden sm:inline-flex items-center gap-1 text-xs text-orange-400 font-medium">
              <Flame className="h-3.5 w-3.5" /> Hot
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          <button onClick={onShare} className={`h-8 w-8 flex items-center justify-center rounded-lg transition-colors ${T.iconBtn}`} title="Copy share snippet">
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Share2 className="h-4 w-4" />}
          </button>
          <button onClick={onToggleBookmark} className={`h-8 w-8 flex items-center justify-center rounded-lg transition-colors ${isBookmarked ? "text-amber-400" : T.iconBtn}`} title="Save for later">
            {isBookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <h2 className={`mt-4 text-base sm:text-lg font-semibold leading-snug tracking-tight ${T.textPrimary}`}>
        {paper.title}
      </h2>
      <div className={`mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs ${T.textMuted}`}>
        <span>{paper.authors}</span>
        <span className="opacity-50">•</span>
        <span>{paper.date}</span>
        <span className="opacity-50">•</span>
        <span className="inline-flex items-center gap-1 text-orange-400/90">
          <Flame className="h-3 w-3" /> {formatK(paper.score)} score
        </span>
        <span className="inline-flex items-center gap-1 text-emerald-400">
          <ArrowUp className="h-3 w-3" /> {paper.delta} today
        </span>
      </div>

      <div className={`mt-4 rounded-xl border p-4 ${isDark ? "bg-zinc-950/40 border-zinc-800" : "bg-zinc-50 border-zinc-100"}`}>
        <div className="flex items-center justify-between mb-2.5 gap-3">
          <span className={`text-xs font-medium uppercase tracking-wide ${T.textSecondary}`}>
            {eli5 ? "Explained simply" : "Questions this paper answers"}
          </span>
          <button
            onClick={onToggleEli5}
            className={`flex-shrink-0 flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border transition-colors ${eli5 ? `${meta.chipBg} ${meta.chipBorder} ${meta.text}` : T.pillInactive}`}
          >
            <Lightbulb className="h-3 w-3" /> ELI5
          </button>
        </div>
        {eli5 ? (
          <p className={`text-sm leading-relaxed ${T.textSecondary}`}>{paper.eli5}</p>
        ) : (
          <ul className="space-y-2">
            {paper.questions.map((q, i) => (
              <li key={i} className={`flex items-start gap-2 text-sm leading-relaxed ${T.textSecondary}`}>
                <ChevronRight className={`h-3.5 w-3.5 mt-0.5 flex-shrink-0 ${meta.text}`} />
                <span>{q}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <a href={`https://arxiv.org/abs/${paper.arxivId}`} target="_blank" rel="noreferrer"
          className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-colors ${T.chipBg}`}>
          <ExternalLink className="h-3 w-3" /> arXiv
        </a>
        {paper.github && (
          <a href={paper.github.url} target="_blank" rel="noreferrer"
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-colors ${T.chipBg}`}>
            <Github className="h-3 w-3" /> GitHub
          </a>
        )}
        {paper.hf && (
          <a href={paper.hf.url} target="_blank" rel="noreferrer"
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-colors ${T.chipBg}`}>
            <span>🤗</span> HF
          </a>
        )}
        <button
          onClick={onDiscuss}
          className={`ml-auto flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-lg font-medium bg-gradient-to-r ${meta.grad} text-white shadow-sm hover:opacity-90 transition-opacity`}
        >
          <MessageSquare className="h-3.5 w-3.5" /> Ask AI
        </button>
      </div>
    </article>
  );
}

/* ----------------------------------------------------------------------- */
/* main app                                                                 */
/* ----------------------------------------------------------------------- */

export default function PaperPulse() {
  const [isDark, setIsDark] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [bookmarks, setBookmarks] = useState(() => new Set());
  const [eli5Map, setEli5Map] = useState({});
  const [copiedId, setCopiedId] = useState(null);

  // Live data state
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [fetchedAt, setFetchedAt] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Chat drawer
  const [drawerPaper, setDrawerPaper] = useState(null);
  const [chatThreads, setChatThreads] = useState({});
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  /* ---------- fetch live papers ---------- */
  const fetchPapers = useCallback(async (isManual = false) => {
    if (isManual) setIsRefreshing(true);
    else setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/papers");
      if (!res.ok) throw new Error(`Server error ${res.status}`);
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setPapers(data.papers || []);
      setFetchedAt(data.fetchedAt ? new Date(data.fetchedAt) : new Date());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  // Initial load + auto-refresh every 10 minutes
  useEffect(() => {
    fetchPapers();
    const id = setInterval(() => fetchPapers(), 10 * 60 * 1000);
    return () => clearInterval(id);
  }, [fetchPapers]);

  // Relative time label
  const lastUpdatedLabel = useMemo(() => {
    if (!fetchedAt) return "…";
    const diffSec = Math.floor((Date.now() - fetchedAt.getTime()) / 1000);
    if (diffSec < 60) return "Just now";
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
    return `${Math.floor(diffSec / 3600)}h ago`;
  }, [fetchedAt]);

  // Refresh label every 30s
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (chatEndRef.current) chatEndRef.current.scrollIntoView({ behavior: "smooth" });
  }, [chatThreads, drawerPaper, isTyping]);

  const filtered = useMemo(() => {
    let list = papers;
    if (bookmarksOnly) list = list.filter((p) => bookmarks.has(p.id));
    else if (activeTab !== "all") list = list.filter((p) => p.category === activeTab);
    return [...list].sort((a, b) => b.score - a.score);
  }, [papers, activeTab, bookmarksOnly, bookmarks]);

  function toggleBookmark(id) {
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  function toggleEli5(id) {
    setEli5Map((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handleShare(paper, rank) {
    const snippet = buildSnippet(paper, rank);
    setCopiedId(paper.id);
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText)
      navigator.clipboard.writeText(snippet).catch(() => {});
    setTimeout(() => setCopiedId((c) => (c === paper.id ? null : c)), 1800);
  }

  function openDrawer(paper) {
    setDrawerPaper(paper);
    setChatThreads((prev) => {
      if (prev[paper.id]) return prev;
      return {
        ...prev,
        [paper.id]: [{ role: "assistant", text: `Hi! I've read "${paper.title}" closely. Ask me about its method, results, limitations, or how it compares to prior work.` }],
      };
    });
  }

  function closeDrawer() { setDrawerPaper(null); setChatInput(""); }

  function sendChat(text) {
    if (!text?.trim() || !drawerPaper) return;
    const paper = drawerPaper;
    setChatThreads((prev) => ({ ...prev, [paper.id]: [...(prev[paper.id] || []), { role: "user", text }] }));
    setChatInput("");
    setIsTyping(true);
    setTimeout(() => {
      setChatThreads((prev) => ({ ...prev, [paper.id]: [...(prev[paper.id] || []), { role: "assistant", text: mockReply(paper, text) }] }));
      setIsTyping(false);
    }, 850 + Math.random() * 500);
  }

  /* ----------------------------- theme tokens ----------------------------- */
  const T = isDark ? {
    page: "bg-zinc-950 text-zinc-100",
    blob1: "bg-cyan-600/10", blob2: "bg-violet-600/10", blob3: "bg-emerald-600/10",
    headerBg: "bg-zinc-950/70 border-zinc-800",
    card: "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700",
    textPrimary: "text-zinc-100", textSecondary: "text-zinc-400", textMuted: "text-zinc-500",
    pillInactive: "bg-zinc-900/60 text-zinc-400 border-zinc-800 hover:text-zinc-200 hover:border-zinc-700",
    divider: "border-zinc-800",
    inputBg: "bg-zinc-900 border-zinc-800 text-zinc-100 placeholder-zinc-500 focus:border-zinc-600",
    drawerBg: "bg-zinc-950/95 border-zinc-800",
    chipBg: "bg-zinc-900 border-zinc-800 hover:border-zinc-600 text-zinc-300",
    bubbleAssistant: "bg-zinc-900 border border-zinc-800 text-zinc-200",
    bubbleUser: "bg-zinc-100 text-zinc-900",
    iconBtn: "text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800",
    overlay: "bg-black/60",
    errorBg: "bg-red-950/30 border-red-900/40 text-red-400",
    skeletonBg: "bg-zinc-800/60",
  } : {
    page: "bg-zinc-50 text-zinc-900",
    blob1: "bg-cyan-300/30", blob2: "bg-violet-300/30", blob3: "bg-emerald-300/30",
    headerBg: "bg-white/70 border-zinc-200",
    card: "bg-white/80 border-zinc-200 hover:border-zinc-300",
    textPrimary: "text-zinc-900", textSecondary: "text-zinc-600", textMuted: "text-zinc-500",
    pillInactive: "bg-white text-zinc-500 border-zinc-200 hover:text-zinc-900 hover:border-zinc-300",
    divider: "border-zinc-200",
    inputBg: "bg-white border-zinc-200 text-zinc-900 placeholder-zinc-400 focus:border-zinc-400",
    drawerBg: "bg-white/95 border-zinc-200",
    chipBg: "bg-zinc-50 border-zinc-200 hover:border-zinc-300 text-zinc-700",
    bubbleAssistant: "bg-zinc-100 border border-zinc-200 text-zinc-800",
    bubbleUser: "bg-zinc-900 text-white",
    iconBtn: "text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100",
    overlay: "bg-black/40",
    errorBg: "bg-red-50 border-red-200 text-red-600",
    skeletonBg: "bg-zinc-200/60",
  };

  const drawerMeta = drawerPaper ? CATEGORY_META[drawerPaper.category] : null;
  const drawerThread = drawerPaper ? chatThreads[drawerPaper.id] || [] : [];

  return (
    <div className={`min-h-screen w-full relative overflow-x-hidden ${T.page} transition-colors duration-300`}>
      <style>{`
        @keyframes ppFadeUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        .pp-card { animation: ppFadeUp .45s ease both; }
        @keyframes ppPulseDot { 0%,100%{opacity:1}50%{opacity:.35} }
        .pp-live-dot { animation: ppPulseDot 2s ease-in-out infinite; }
        .pp-scroll::-webkit-scrollbar { height:0; width:5px; }
        @keyframes ppSkeleton { 0%,100%{opacity:.4}50%{opacity:.8} }
        .pp-skeleton { animation: ppSkeleton 1.4s ease-in-out infinite; }
      `}</style>

      {/* ambient glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className={`absolute -top-32 -left-24 h-96 w-96 rounded-full blur-3xl ${T.blob1}`} />
        <div className={`absolute top-1/3 -right-24 h-96 w-96 rounded-full blur-3xl ${T.blob2}`} />
        <div className={`absolute bottom-0 left-1/3 h-96 w-96 rounded-full blur-3xl ${T.blob3}`} />
      </div>

      {/* sticky header */}
      <div className={`sticky top-0 z-30 backdrop-blur-md border-b ${T.headerBg}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-5 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-cyan-500 via-indigo-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 flex-shrink-0">
              <Radio className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight leading-none">
                PaperPulse<span className="text-indigo-400">.ai</span>
              </h1>
              <p className={`text-xs mt-0.5 ${T.textMuted}`}>Trending AI &amp; systems research, ranked in real time</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* live indicator */}
            <div className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border ${T.pillInactive}`}>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pp-live-dot" />
              <span>Updated {lastUpdatedLabel}</span>
            </div>
            {/* manual refresh */}
            <button
              onClick={() => fetchPapers(true)}
              disabled={isRefreshing}
              className={`h-8 w-8 flex items-center justify-center rounded-full border transition-colors ${T.pillInactive} disabled:opacity-50`}
              title="Refresh papers"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
            </button>
            {/* bookmarks */}
            <button
              onClick={() => setBookmarksOnly((b) => !b)}
              className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition-colors ${bookmarksOnly ? "bg-amber-500/15 text-amber-400 border-amber-500/30" : T.pillInactive}`}
            >
              {bookmarksOnly ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
              Saved{bookmarks.size > 0 ? ` (${bookmarks.size})` : ""}
            </button>
            {/* theme */}
            <button
              onClick={() => setIsDark((d) => !d)}
              className={`h-8 w-8 flex items-center justify-center rounded-full border transition-colors ${T.pillInactive}`}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* category tabs */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-3 overflow-x-auto pp-scroll">
          <div className="flex items-center gap-2 w-max">
            {TABS.map((tab) => {
              const meta = CATEGORY_META[tab.id];
              const active = !bookmarksOnly && activeTab === tab.id;
              const activeClasses = active
                ? meta ? `${meta.chipBg} ${meta.chipBorder} ${meta.text}` : isDark ? "bg-zinc-100 text-zinc-900 border-zinc-100" : "bg-zinc-900 text-white border-zinc-900"
                : T.pillInactive;
              return (
                <button key={tab.id} onClick={() => { setBookmarksOnly(false); setActiveTab(tab.id); }}
                  className={`whitespace-nowrap text-sm px-3.5 py-1.5 rounded-full border transition-colors duration-200 ${activeClasses}`}>
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* main feed */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 relative z-10">
        {/* error banner */}
        {error && (
          <div className={`mb-6 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${T.errorBg}`}>
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <span>Failed to load papers: {error}</span>
            <button onClick={() => fetchPapers(true)} className="ml-auto underline text-xs">Retry</button>
          </div>
        )}

        {/* skeleton loading */}
        {loading && (
          <div className="space-y-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className={`pp-skeleton rounded-2xl border p-5 sm:p-6 ${T.card}`} style={{ animationDelay: `${i * 80}ms` }}>
                <div className="flex items-center gap-3">
                  <div className={`h-9 w-9 rounded-lg ${T.skeletonBg}`} />
                  <div className={`h-5 w-28 rounded-md ${T.skeletonBg}`} />
                </div>
                <div className={`mt-4 h-5 w-4/5 rounded ${T.skeletonBg}`} />
                <div className={`mt-2 h-4 w-3/5 rounded ${T.skeletonBg}`} />
                <div className={`mt-4 h-24 rounded-xl ${T.skeletonBg}`} />
              </div>
            ))}
          </div>
        )}

        {/* empty state */}
        {!loading && filtered.length === 0 && (
          <div className={`text-center py-24 ${T.textMuted}`}>
            <Bookmark className="h-8 w-8 mx-auto mb-3 opacity-40" />
            <p className="text-sm">
              {bookmarksOnly
                ? "No saved papers yet — bookmark any card to build your reading list."
                : "No papers found in this category right now."}
            </p>
          </div>
        )}

        {/* paper cards */}
        {!loading && filtered.length > 0 && (
          <div className="space-y-4">
            {filtered.map((paper, idx) => (
              <PaperCard
                key={paper.id}
                paper={paper}
                rank={idx + 1}
                isDark={isDark}
                T={T}
                isBookmarked={bookmarks.has(paper.id)}
                eli5={!!eli5Map[paper.id]}
                copied={copiedId === paper.id}
                onToggleBookmark={() => toggleBookmark(paper.id)}
                onToggleEli5={() => toggleEli5(paper.id)}
                onShare={() => handleShare(paper, idx + 1)}
                onDiscuss={() => openDrawer(paper)}
                style={{ animationDelay: `${idx * 40}ms` }}
              />
            ))}
          </div>
        )}

        <p className={`mt-10 text-center text-xs ${T.textMuted}`}>
          Live data from arXiv — scores are computed from recency, refreshed every 10 minutes.
        </p>
      </main>

      {/* chat drawer */}
      {drawerPaper && (
        <>
          <div className={`fixed inset-0 z-40 ${T.overlay} transition-opacity`} onClick={closeDrawer} />
          <div className={`fixed right-0 top-0 z-50 h-full w-full max-w-md border-l ${T.drawerBg} backdrop-blur-xl flex flex-col`}>
            <div className={`flex items-start justify-between gap-3 px-5 py-4 border-b ${T.divider}`}>
              <div className="min-w-0">
                <p className={`text-xs ${T.textMuted}`}>Ask AI · powered by PaperPulse</p>
                <h3 className={`text-sm font-semibold mt-0.5 leading-snug ${T.textPrimary}`}>{drawerPaper.title}</h3>
              </div>
              <button onClick={closeDrawer} className={`h-8 w-8 flex items-center justify-center rounded-lg flex-shrink-0 ${T.iconBtn}`}>
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {drawerThread.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${m.role === "user" ? T.bubbleUser : T.bubbleAssistant}`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className={`rounded-xl px-3.5 py-2.5 ${T.bubbleAssistant}`}>
                    <span className="inline-flex gap-1">
                      {[0, 120, 240].map((d) => (
                        <span key={d} className="h-1.5 w-1.5 rounded-full bg-current animate-bounce" style={{ animationDelay: `${d}ms` }} />
                      ))}
                    </span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {drawerThread.length <= 1 && (
              <div className="px-5 pb-3 flex flex-wrap gap-2">
                {[drawerPaper.questions[0], "What are its limitations?", "How does this compare to prior work?"].map((chip, i) => (
                  <button key={i} onClick={() => sendChat(chip)}
                    className={`text-xs text-left px-3 py-1.5 rounded-full border transition-colors ${T.chipBg}`}>
                    {chip}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => { e.preventDefault(); sendChat(chatInput); }}
              className={`flex items-center gap-2 px-4 py-3 border-t ${T.divider}`}
            >
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about this paper…"
                className={`flex-1 text-sm rounded-lg px-3.5 py-2.5 border outline-none transition-colors ${T.inputBg}`}
              />
              <button type="submit"
                className={`h-9 w-9 flex items-center justify-center rounded-lg bg-gradient-to-br ${drawerMeta.grad} text-white flex-shrink-0`}>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
