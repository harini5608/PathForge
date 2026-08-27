import React from "react";
import { CheckCircle2, Trophy, Flame, X } from "lucide-react";
import { useToast } from "../../context/ToastContext.jsx";

const ICONS = { good: CheckCircle2, xp: Trophy, streak: Flame, brand: CheckCircle2 };
const TONE_STYLES = {
  good: "border-emerald-200 bg-emerald-50 text-good",
  xp: "border-amber-200 bg-amber-50 text-xp-500",
  streak: "border-brand-200 bg-brand-50 text-brand-600",
  brand: "border-amp-200 bg-amp-50 text-amp-600",
};

export default function ToastStack() {
  const { toasts, dismiss } = useToast();

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 w-[min(360px,calc(100vw-2.5rem))]">
      {toasts.map((t) => {
        const Icon = ICONS[t.tone] || CheckCircle2;
        return (
          <div
            key={t.id}
            className={`flex items-start gap-3 px-4 py-3 rounded-xl2 border shadow-pop bg-surface animate-[float_0.4s_ease] ${TONE_STYLES[t.tone]}`}
            role="status"
          >
            <Icon size={18} className="shrink-0 mt-0.5" />
            <p className="text-sm font-medium flex-1 text-ink">{t.message}</p>
            <button onClick={() => dismiss(t.id)} className="text-ink-faint hover:text-ink shrink-0">
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
