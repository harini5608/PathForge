import React from "react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts";

export default function SkillRadar({ roadmap, completedMilestones }) {
  const completedSet = new Set(completedMilestones);
  const data = roadmap.phases.map((p) => ({
    phase: p.name,
    completion: p.milestones.length
      ? Math.round((p.milestones.filter((m) => completedSet.has(m.id)).length / p.milestones.length) * 100)
      : 0,
  }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <RadarChart data={data} outerRadius="72%">
        <PolarGrid stroke="#E7E7F2" />
        <PolarAngleAxis dataKey="phase" tick={{ fontSize: 11, fill: "#6E7191" }} />
        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
        <Radar dataKey="completion" stroke="#5B3DF6" fill="#5B3DF6" fillOpacity={0.28} strokeWidth={2} />
        <Tooltip
          contentStyle={{ borderRadius: 12, border: "1px solid #E7E7F2", fontSize: 12 }}
          formatter={(v) => [`${v}%`, "Complete"]}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
