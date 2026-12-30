"use client";

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function AdminGrowthChart({ data }: { data: Array<{ day: string; users: number; badges: number; updates: number; integrations: number }> }) {
  const legend = [
    { key: "users", label: "New users", color: "#39d353" },
    { key: "badges", label: "Badge usage", color: "#7ee787" },
    { key: "updates", label: "Daily streak updates", color: "#58a6ff" },
    { key: "integrations", label: "README integrations", color: "#f2cc60" },
  ];
  return <div className="admin-chart">
    <div className="admin-chart-legend">{legend.map((item) => <span key={item.key}><i style={{ background: item.color }}/>{item.label}</span>)}</div>
    <div className="admin-chart-area"><ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}><XAxis dataKey="day" tick={{ fill: "#829087", fontSize: 11 }} tickFormatter={(value: string) => value.slice(5)} interval="preserveStartEnd"/><YAxis domain={[0, (dataMax: number) => Math.max(1, dataMax)]} tick={{ fill: "#829087", fontSize: 11 }} allowDecimals={false}/><Tooltip contentStyle={{ background: "#11191d", border: "1px solid #34473a", borderRadius: 10 }} labelStyle={{ color: "#aab7c4" }}/><Line type="monotone" dataKey="users" stroke="#39d353" strokeWidth={2} dot={false}/><Line type="monotone" dataKey="badges" stroke="#7ee787" strokeWidth={2} dot={false}/><Line type="monotone" dataKey="updates" stroke="#58a6ff" strokeWidth={2} dot={false}/><Line type="monotone" dataKey="integrations" stroke="#f2cc60" strokeWidth={2} dot={false}/></LineChart>
    </ResponsiveContainer></div>
  </div>;
}
