import { Bookmark, BookmarkCheck, RefreshCw, Sun, Moon, Radio } from "lucide-react";
import Link from "next/link";
import { TABS, CATEGORY_META } from "../lib/constants";

export default function Header({
  T,
  isDark,
  setIsDark,
  lastUpdatedLabel,
  isRefreshing,
  onRefresh,
  bookmarksOnly,
  setBookmarksOnly,
  bookmarkCount,
  activeTab,
  setActiveTab,
}) {
  return (
    <div className={`sticky top-0 z-30 backdrop-blur-md border-b ${T.headerBg}`}>
      {/* top row: branding + controls */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-5 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        {/* branding */}
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-cyan-500 via-indigo-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 flex-shrink-0">
            <Radio className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight leading-none">
              PaperPulse<span className="text-indigo-400">.ai</span>
            </h1>
            <p className={`text-xs mt-0.5 ${T.textMuted}`}>
              Trending robotics, AI &amp; hardware research, ranked in real time
            </p>
          </div>
        </div>

        {/* controls */}
        <div className="flex items-center gap-2">
          {/* live indicator */}
          <div className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border ${T.pillInactive}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pp-live-dot" />
            <span>Updated {lastUpdatedLabel}</span>
          </div>

          {/* manual refresh */}
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className={`h-8 w-8 flex items-center justify-center rounded-full border transition-colors ${T.pillInactive} disabled:opacity-50`}
            title="Refresh papers"
            aria-label="Refresh papers"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
          </button>

          {/* bookmarks toggle */}
          <button
            onClick={() => setBookmarksOnly((b) => !b)}
            aria-pressed={bookmarksOnly}
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition-colors ${
              bookmarksOnly
                ? "bg-amber-500/15 text-amber-400 border-amber-500/30"
                : T.pillInactive
            }`}
          >
            {bookmarksOnly
              ? <BookmarkCheck className="h-3.5 w-3.5" />
              : <Bookmark className="h-3.5 w-3.5" />}
            Saved{bookmarkCount > 0 ? ` (${bookmarkCount})` : ""}
          </button>

          {/* theme toggle */}
          <button
            onClick={() => setIsDark((d) => !d)}
            className={`h-8 w-8 flex items-center justify-center rounded-full border transition-colors ${T.pillInactive}`}
            title="Toggle theme"
            aria-label="Toggle color theme"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href="/about"
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${T.pillInactive}`}
          >
            About
          </Link>
        </div>
      </div>

      {/* category tabs */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-3 overflow-x-auto pp-scroll">
        <div className="flex items-center gap-2 w-max">
          {TABS.map((tab) => {
            const meta = CATEGORY_META[tab.id];
            const active = !bookmarksOnly && activeTab === tab.id;
            const activeClasses = active
              ? meta
                ? `${meta.chipBg} ${meta.chipBorder} ${meta.text}`
                : isDark
                ? "bg-zinc-100 text-zinc-900 border-zinc-100"
                : "bg-zinc-900 text-white border-zinc-900"
              : T.pillInactive;

            return (
              <button
                key={tab.id}
                onClick={() => {
                  setBookmarksOnly(false);
                  setActiveTab(tab.id);
                }}
                aria-pressed={active}
                className={`whitespace-nowrap text-sm px-3.5 py-1.5 rounded-full border transition-colors duration-200 ${activeClasses}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
