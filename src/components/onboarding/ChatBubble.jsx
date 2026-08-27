import React from "react";
import { Zap, User } from "lucide-react";

export default function ChatBubble({ from = "bot", children }) {
  const isBot = from === "bot";
  return (
    <div className={`flex items-start gap-3 ${isBot ? "" : "flex-row-reverse"}`}>
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
          isBot ? "bg-amp-gradient" : "bg-canvas border border-line"
        }`}
      >
        {isBot ? <Zap size={14} className="text-white" fill="white" /> : <User size={14} className="text-ink-muted" />}
      </div>
      <div
        className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isBot
            ? "bg-surface border border-line rounded-tl-sm text-ink"
            : "bg-amp-gradient text-white rounded-tr-sm"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
