import React, { useEffect, useRef, useState } from "react";
import { Send, Zap, User } from "lucide-react";
import { useLearner } from "../../context/LearnerContext.jsx";
import { askAssistant, isUsingRealLLM } from "../../services/aiService.js";

const SUGGESTIONS = [
  "What's next for me?",
  "How long will this whole path take?",
  "Why was my first milestone recommended?",
];

export default function AssistantChat() {
  const { profile, roadmap } = useLearner();
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: `Hi ${profile.name || ""}! Ask me why anything on your roadmap was recommended, how long it'll take, or what to do next.`,
    },
  ]);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  async function send(text) {
    const question = (text ?? draft).trim();
    if (!question) return;
    setDraft("");
    setMessages((m) => [...m, { from: "user", text: question }]);
    setThinking(true);
    const answer = await askAssistant(question, { profile, roadmap });
    setThinking(false);
    setMessages((m) => [...m, { from: "bot", text: answer }]);
  }

  return (
    <div className="flex flex-col h-[70vh] max-h-[720px] bg-canvas border border-line rounded-xl2 shadow-card overflow-hidden">
      <div className="px-5 py-3 border-b border-line bg-surface flex items-center justify-between">
        <span className="text-sm font-semibold text-ink">PathForge Assistant</span>
        <span className="text-[10px] font-mono px-2 py-1 rounded-full bg-amp-50 text-amp-600">
          {isUsingRealLLM ? "Live LLM" : "Offline reasoning engine"}
        </span>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex items-start gap-3 ${m.from === "user" ? "flex-row-reverse" : ""}`}>
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                m.from === "bot" ? "bg-amp-gradient" : "bg-canvas border border-line"
              }`}
            >
              {m.from === "bot" ? (
                <Zap size={14} className="text-white" fill="white" />
              ) : (
                <User size={14} className="text-ink-muted" />
              )}
            </div>
            <div
              className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                m.from === "bot"
                  ? "bg-surface border border-line rounded-tl-sm text-ink"
                  : "bg-amp-gradient text-white rounded-tr-sm"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        {thinking && (
          <div className="flex items-center gap-3 pl-11 text-xs text-ink-faint">
            <span className="w-1.5 h-1.5 rounded-full bg-amp-400 animate-pulseGlow" />
            <span className="w-1.5 h-1.5 rounded-full bg-amp-400 animate-pulseGlow [animation-delay:0.2s]" />
            <span className="w-1.5 h-1.5 rounded-full bg-amp-400 animate-pulseGlow [animation-delay:0.4s]" />
          </div>
        )}
      </div>

      <div className="border-t border-line bg-surface p-3 space-y-2">
        <div className="flex flex-wrap gap-2 px-1">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="text-xs px-3 py-1.5 rounded-full border border-line text-ink-muted hover:border-amp-400 hover:text-amp-600 transition"
            >
              {s}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
          className="flex items-center gap-2"
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Ask about your roadmap..."
            className="flex-1 px-4 py-2.5 rounded-full border border-line bg-canvas text-sm focus:outline-none focus:ring-2 focus:ring-amp-400"
          />
          <button
            type="submit"
            className="w-10 h-10 rounded-full bg-amp-gradient flex items-center justify-center text-white shrink-0 hover:opacity-90 transition"
            aria-label="Send"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
