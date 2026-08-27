import React from "react";
import { BookOpen, Hammer, ClipboardCheck, Clock } from "lucide-react";
import Badge from "../ui/Badge.jsx";

const TYPE_META = {
  course: { icon: BookOpen, tone: "amp", label: "Course" },
  project: { icon: Hammer, tone: "brand", label: "Project" },
  assessment: { icon: ClipboardCheck, tone: "good", label: "Assessment" },
};

export default function CourseCard({ resource }) {
  const meta = TYPE_META[resource.type];
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl border border-line bg-canvas">
      <div className="w-9 h-9 rounded-lg bg-surface border border-line flex items-center justify-center shrink-0">
        <meta.icon size={16} className="text-ink-soft" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <Badge tone={meta.tone}>{meta.label}</Badge>
          <Badge tone="neutral">{resource.level}</Badge>
          <span className="text-xs text-ink-faint flex items-center gap-1">
            <Clock size={11} /> {resource.hours}h
          </span>
        </div>
        <h4 className="font-medium text-sm text-ink truncate">{resource.title}</h4>
        <p className="text-xs text-ink-muted mt-0.5">{resource.provider}</p>
        <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">{resource.description}</p>
      </div>
    </div>
  );
}
