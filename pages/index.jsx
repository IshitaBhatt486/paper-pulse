import { useState, useMemo, useEffect } from "react";
import { getTheme }    from "../lib/theme";
import { buildSnippet, relativeTime } from "../lib/utils";
import { usePapers }   from "../hooks/usePapers";
import { useChat }     from "../hooks/useChat";
import Header          from "../components/Header";
import PaperFeed       from "../components/PaperFeed";
import ChatDrawer      from "../components/ChatDrawer";

export default function PaperPulse() {
  const [isDark, setIsDark]               = useState(true);
  const [activeTab, setActiveTab]         = useState("all");
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [bookmarks, setBookmarks]         = useState(() => new Set());
  const [eli5Map, setEli5Map]             = useState({});
  const [copiedId, setCopiedId]           = useState(null);

  // tick every 30 s so "Updated X ago" label stays fresh
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 30_000);
    return () => clearInterval(id);
  }, []);

  const { papers, loading, error, fetchedAt, isRefreshing, fetchPapers } = usePapers();
  const { drawerPaper, drawerThread, chatInput, setChatInput, isTyping, chatEndRef, openDrawer, closeDrawer, sendChat } = useChat();

  const T = getTheme(isDark);

  const filtered = useMemo(() => {
    let list = papers;
    if (bookmarksOnly)       list = list.filter((p) => bookmarks.has(p.id));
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

  function handleShare(paper, rank) {
    setCopiedId(paper.id);
    navigator.clipboard?.writeText(buildSnippet(paper, rank)).catch(() => {});
    setTimeout(() => setCopiedId((c) => (c === paper.id ? null : c)), 1800);
  }

  return (
    <div className={`min-h-screen w-full relative overflow-x-hidden ${T.page} transition-colors duration-300`}>
      <style>{`
        @keyframes ppFadeUp { from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)} }
        .pp-card { animation: ppFadeUp .45s ease both; }
        @keyframes ppPulseDot { 0%,100%{opacity:1}50%{opacity:.35} }
        .pp-live-dot { animation: ppPulseDot 2s ease-in-out infinite; }
        .pp-scroll::-webkit-scrollbar { height:0; width:5px; }
        @keyframes ppSkeleton { 0%,100%{opacity:.4}50%{opacity:.8} }
        .pp-skeleton { animation: ppSkeleton 1.4s ease-in-out infinite; }
      `}</style>

      {/* ambient glow blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className={`absolute -top-32 -left-24 h-96 w-96 rounded-full blur-3xl ${T.blob1}`} />
        <div className={`absolute top-1/3 -right-24 h-96 w-96 rounded-full blur-3xl ${T.blob2}`} />
        <div className={`absolute bottom-0 left-1/3 h-96 w-96 rounded-full blur-3xl ${T.blob3}`} />
      </div>

      <Header
        T={T}
        isDark={isDark}
        setIsDark={setIsDark}
        lastUpdatedLabel={relativeTime(fetchedAt)}
        isRefreshing={isRefreshing}
        onRefresh={() => fetchPapers(true)}
        bookmarksOnly={bookmarksOnly}
        setBookmarksOnly={setBookmarksOnly}
        bookmarkCount={bookmarks.size}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <PaperFeed
        papers={filtered}
        loading={loading}
        error={error}
        bookmarksOnly={bookmarksOnly}
        isDark={isDark}
        T={T}
        bookmarks={bookmarks}
        eli5Map={eli5Map}
        copiedId={copiedId}
        onRefresh={() => fetchPapers(true)}
        onToggleBookmark={toggleBookmark}
        onToggleEli5={(id) => setEli5Map((prev) => ({ ...prev, [id]: !prev[id] }))}
        onShare={handleShare}
        onDiscuss={openDrawer}
      />

      <ChatDrawer
        paper={drawerPaper}
        thread={drawerThread}
        chatInput={chatInput}
        setChatInput={setChatInput}
        isTyping={isTyping}
        chatEndRef={chatEndRef}
        T={T}
        onClose={closeDrawer}
        onSend={sendChat}
      />
    </div>
  );
}
