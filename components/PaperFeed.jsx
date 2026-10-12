import { Bookmark, AlertCircle } from "lucide-react";
import Link from "next/link";
import PaperCard from "./PaperCard";

function SkeletonCard({ T, style }) {
  return (
    <div
      className={`pp-skeleton rounded-2xl border p-5 sm:p-6 ${T.card}`}
      style={style}
    >
      <div className="flex items-center gap-3">
        <div className={`h-9 w-9 rounded-lg ${T.skeletonBg}`} />
        <div className={`h-5 w-28 rounded-md ${T.skeletonBg}`} />
      </div>
      <div className={`mt-4 h-5 w-4/5 rounded ${T.skeletonBg}`} />
      <div className={`mt-2 h-4 w-3/5 rounded ${T.skeletonBg}`} />
      <div className={`mt-4 h-24 rounded-xl ${T.skeletonBg}`} />
    </div>
  );
}

export default function PaperFeed({
  papers,
  loading,
  error,
  bookmarksOnly,
  isDark,
  T,
  bookmarks,
  eli5Map,
  copiedId,
  onRefresh,
  onToggleBookmark,
  onToggleEli5,
  onShare,
  onDiscuss,
}) {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 relative z-10">
      {/* error banner */}
      {error && (
        <div className={`mb-6 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${T.errorBg}`}>
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <span>Failed to load papers: {error}</span>
          <button onClick={onRefresh} className="ml-auto underline text-xs">
            Retry
          </button>
        </div>
      )}

      {/* skeleton loading state */}
      {loading && (
        <div className="space-y-4">
          {[...Array(6)].map((_, i) => (
            <SkeletonCard
              key={i}
              T={T}
              style={{ animationDelay: `${i * 80}ms` }}
            />
          ))}
        </div>
      )}

      {/* empty state */}
      {!loading && papers.length === 0 && (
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
      {!loading && papers.length > 0 && (
        <div className="space-y-4">
          {papers.map((paper, idx) => (
            <PaperCard
              key={paper.id}
              paper={paper}
              rank={idx + 1}
              isDark={isDark}
              T={T}
              isBookmarked={bookmarks.has(paper.id)}
              eli5={!!eli5Map[paper.id]}
              copied={copiedId === paper.id}
              onToggleBookmark={() => onToggleBookmark(paper.id)}
              onToggleEli5={() => onToggleEli5(paper.id)}
              onShare={() => onShare(paper, idx + 1)}
              onDiscuss={() => onDiscuss(paper)}
              style={{ animationDelay: `${idx * 40}ms` }}
            />
          ))}
        </div>
      )}

      <footer className={`mt-10 text-center text-xs ${T.textMuted}`}>
        <p>Live data from arXiv — scores are computed from recency, refreshed every 10 minutes.</p>
        <p className="mt-3 space-x-4">
          <Link href="/privacy" className="hover:text-cyan-400 underline underline-offset-4">Privacy</Link>
          <Link href="/terms" className="hover:text-cyan-400 underline underline-offset-4">Terms &amp; Disclaimer</Link>
        </p>
      </footer>
    </main>
  );
}
