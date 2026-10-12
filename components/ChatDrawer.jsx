import { X, Send } from "lucide-react";
import { CATEGORY_META } from "../lib/constants";

export default function ChatDrawer({
  paper,
  thread,
  chatInput,
  setChatInput,
  isTyping,
  chatEndRef,
  T,
  onClose,
  onSend,
}) {
  if (!paper) return null;

  const meta = CATEGORY_META[paper.category];

  return (
    <>
      {/* backdrop */}
      <div
        className={`fixed inset-0 z-40 ${T.overlay} transition-opacity`}
        onClick={onClose}
      />

      {/* drawer panel */}
      <div className={`fixed right-0 top-0 z-50 h-full w-full max-w-md border-l ${T.drawerBg} backdrop-blur-xl flex flex-col`}>
        {/* header */}
        <div className={`flex items-start justify-between gap-3 px-5 py-4 border-b ${T.divider}`}>
          <div className="min-w-0">
            <p className={`text-xs ${T.textMuted}`}>Ask AI · powered by PaperPulse</p>
            <h3 className={`text-sm font-semibold mt-0.5 leading-snug ${T.textPrimary}`}>
              {paper.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className={`h-8 w-8 flex items-center justify-center rounded-lg flex-shrink-0 ${T.iconBtn}`}
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* message thread */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {thread.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                m.role === "user" ? T.bubbleUser : T.bubbleAssistant
              }`}>
                {m.text}
              </div>
            </div>
          ))}

          {/* typing indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className={`rounded-xl px-3.5 py-2.5 ${T.bubbleAssistant}`}>
                <span className="inline-flex gap-1">
                  {[0, 120, 240].map((d) => (
                    <span
                      key={d}
                      className="h-1.5 w-1.5 rounded-full bg-current animate-bounce"
                      style={{ animationDelay: `${d}ms` }}
                    />
                  ))}
                </span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* suggested prompts (shown only at conversation start) */}
        {thread.length <= 1 && (
          <div className="px-5 pb-3 flex flex-wrap gap-2">
            {[
              paper.questions[0],
              "What are its limitations?",
              "How does this compare to prior work?",
            ].map((chip, i) => (
              <button
                key={i}
                onClick={() => onSend(chip)}
                className={`text-xs text-left px-3 py-1.5 rounded-full border transition-colors ${T.chipBg}`}
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        {/* input bar */}
        <form
          onSubmit={(e) => { e.preventDefault(); onSend(chatInput); }}
          className={`flex items-center gap-2 px-4 py-3 border-t ${T.divider}`}
        >
          <input
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Ask about this paper…"
            aria-label="Ask a question about this paper"
            className={`flex-1 text-sm rounded-lg px-3.5 py-2.5 border outline-none transition-colors ${T.inputBg}`}
          />
          <button
            type="submit"
            className={`h-9 w-9 flex items-center justify-center rounded-lg bg-gradient-to-br ${meta.grad} text-white flex-shrink-0`}
            aria-label="Send"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </>
  );
}
