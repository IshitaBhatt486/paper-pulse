import {
  Flame, ArrowUp, Share2, Bookmark, BookmarkCheck,
  Check, Lightbulb, ChevronRight, ExternalLink, Github, MessageSquare,
} from "lucide-react";
import { CATEGORY_META } from "../lib/constants";
import { formatK } from "../lib/utils";

export default function PaperCard({
  paper,
  rank,
  isDark,
  T,
  isBookmarked,
  eli5,
  copied,
  onToggleBookmark,
  onToggleEli5,
  onShare,
  onDiscuss,
  style,
}) {
  const meta = CATEGORY_META[paper.category];
  const Icon = meta.icon;

  return (
    <article
      style={style}
      className={`pp-card group relative rounded-2xl border p-5 sm:p-6 backdrop-blur-sm transition-colors duration-300 ${T.card}`}
    >
      {/* card header: rank badge + category chip + action buttons */}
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
          <button
            onClick={onShare}
            className={`h-8 w-8 flex items-center justify-center rounded-lg transition-colors ${T.iconBtn}`}
            title="Copy share snippet"
            aria-label="Copy share snippet"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Share2 className="h-4 w-4" />}
          </button>
          <button
            onClick={onToggleBookmark}
            className={`h-8 w-8 flex items-center justify-center rounded-lg transition-colors ${isBookmarked ? "text-amber-400" : T.iconBtn}`}
            title="Save for later"
            aria-label={isBookmarked ? "Remove saved paper" : "Save paper for later"}
            aria-pressed={isBookmarked}
          >
            {isBookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* title + meta row */}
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

      {/* questions / eli5 panel */}
      <div className={`mt-4 rounded-xl border p-4 ${isDark ? "bg-zinc-950/40 border-zinc-800" : "bg-zinc-50 border-zinc-100"}`}>
        <div className="flex items-center justify-between mb-2.5 gap-3">
          <span className={`text-xs font-medium uppercase tracking-wide ${T.textSecondary}`}>
            {eli5 ? "Explained simply" : "Questions this paper answers"}
          </span>
          <button
            onClick={onToggleEli5}
            className={`flex-shrink-0 flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border transition-colors ${
              eli5 ? `${meta.chipBg} ${meta.chipBorder} ${meta.text}` : T.pillInactive
            }`}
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

      {/* footer links */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <a
          href={`https://arxiv.org/abs/${paper.arxivId}`}
          target="_blank"
          rel="noreferrer"
          className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-colors ${T.chipBg}`}
        >
          <ExternalLink className="h-3 w-3" /> arXiv
        </a>
        {paper.github && (
          <a
            href={paper.github.url}
            target="_blank"
            rel="noreferrer"
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-colors ${T.chipBg}`}
          >
            <Github className="h-3 w-3" /> GitHub
          </a>
        )}
        {paper.hf && (
          <a
            href={paper.hf.url}
            target="_blank"
            rel="noreferrer"
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-colors ${T.chipBg}`}
          >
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
