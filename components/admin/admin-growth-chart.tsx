"use client";

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function AdminGrowthChart({ data }: { data: Array<{ day: string; users: number; badges: number; updates: number; integrations: number }> }) {
  return <div style={{ height: 280 }}><ResponsiveContainer width="100%" height="100%">
    <LineChart data={data}><XAxis dataKey="day" hide/><YAxis domain={[0, (dataMax: number) => Math.max(1, dataMax)]}/><Tooltip/><Line type="monotone" dataKey="users" stroke="#39d353"/><Line type="monotone" dataKey="badges" stroke="#7ee787"/><Line type="monotone" dataKey="updates" stroke="#58a6ff"/><Line type="monotone" dataKey="integrations" stroke="#f2cc60"/></LineChart>
  </ResponsiveContainer></div>;
}
