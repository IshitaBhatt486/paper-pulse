import { useState, useEffect, useRef } from "react";
import { mockReply } from "../lib/utils";

export function useChat() {
  const [drawerPaper, setDrawerPaper]   = useState(null);
  const [chatThreads, setChatThreads]   = useState({});
  const [chatInput, setChatInput]       = useState("");
  const [isTyping, setIsTyping]         = useState(false);
  const chatEndRef                       = useRef(null);

  // Scroll to latest message whenever the thread or typing state changes
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatThreads, drawerPaper, isTyping]);

  function openDrawer(paper) {
    setDrawerPaper(paper);
    setChatThreads((prev) => {
      if (prev[paper.id]) return prev;
      return {
        ...prev,
        [paper.id]: [
          {
            role: "assistant",
            text: `Hi! I've read "${paper.title}" closely. Ask me about its method, results, limitations, or how it compares to prior work.`,
          },
        ],
      };
    });
  }

  function closeDrawer() {
    setDrawerPaper(null);
    setChatInput("");
  }

  function sendChat(text) {
    if (!text?.trim() || !drawerPaper) return;
    const paper = drawerPaper;

    setChatThreads((prev) => ({
      ...prev,
      [paper.id]: [...(prev[paper.id] || []), { role: "user", text }],
    }));
    setChatInput("");
    setIsTyping(true);

    setTimeout(() => {
      setChatThreads((prev) => ({
        ...prev,
        [paper.id]: [
          ...(prev[paper.id] || []),
          { role: "assistant", text: mockReply(paper, text) },
        ],
      }));
      setIsTyping(false);
    }, 850 + Math.random() * 500);
  }

  const drawerThread = drawerPaper ? chatThreads[drawerPaper.id] || [] : [];

  return {
    drawerPaper,
    drawerThread,
    chatInput,
    setChatInput,
    isTyping,
    chatEndRef,
    openDrawer,
    closeDrawer,
    sendChat,
  };
}
