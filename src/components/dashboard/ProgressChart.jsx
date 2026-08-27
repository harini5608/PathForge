import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export default function ProgressChart({ roadmap, completedMilestones }) {
  const completedSet = new Set(completedMilestones);
  const data = roadmap.phases.map((p) => {
    const doneHours = p.milestones.filter((m) => completedSet.has(m.id)).reduce((s, m) => s + m.hours, 0);
    const totalHours = p.milestones.reduce((s, m) => s + m.hours, 0);
    return { phase: p.name, Completed: doneHours, Remaining: Math.max(totalHours - doneHours, 0) };
  });

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} barSize={28}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E7E7F2" vertical={false} />
        <XAxis dataKey="phase" tick={{ fontSize: 11, fill: "#6E7191" }} axisLine={{ stroke: "#E7E7F2" }} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: "#6E7191" }} axisLine={false} tickLine={false} unit="h" />
        <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E7E7F2", fontSize: 12 }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Bar dataKey="Completed" stackId="a" fill="#0EA968" radius={[0, 0, 0, 0]} />
        <Bar dataKey="Remaining" stackId="a" fill="#C6B8FF" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
