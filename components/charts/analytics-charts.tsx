"use client";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer,
  Tooltip, XAxis, YAxis
} from "recharts";
import type { buildChartData } from "@/lib/chart-data";

type ChartData = ReturnType<typeof buildChartData>;
const colors = ["#39d353", "#2ea043", "#56d364", "#7ee787", "#238636", "#a5d6a7", "#66bb91", "#8eb89c"];
const axis = { fill: "#aab7c4", fontSize: 11 };
const tooltip = { background: "#17221b", border: "1px solid #344b3a", borderRadius: 10, color: "#e6edf3" };

function ChartFrame({ title, description, rows, children }: { title: string; description: string; rows: { label: string; value: number }[]; children: React.ReactNode }) {
  return <article className="panel chart-panel">
    <p className="section-kicker">Analytics</p><h2>{title}</h2><p className="chart-description">{description}</p>
    <div className="chart-area">{children}</div>
    <details className="chart-data"><summary>View data table</summary>
      <table><caption className="sr-only">{title}</caption><thead><tr><th scope="col">Category</th><th scope="col">Repositories</th></tr></thead>
        <tbody>{rows.map(row => <tr key={row.label}><th scope="row">{row.label}</th><td>{row.value}</td></tr>)}</tbody>
      </table>
    </details>
  </article>;
}
function Bars({ data }: { data: { name: string; count: number }[] }) {
  return <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 320, height: 210 }}>
    <BarChart data={data} margin={{ top: 8, right: 8, bottom: 4, left: -22 }} accessibilityLayer>
      <CartesianGrid stroke="#29382f" vertical={false}/>
      <XAxis dataKey="name" tick={axis} axisLine={false} tickLine={false}/>
      <YAxis tick={axis} axisLine={false} tickLine={false} allowDecimals={false}/>
      <Tooltip contentStyle={tooltip} cursor={{ fill: "#ffffff0a" }}/>
      <Bar dataKey="count" name="Repositories" radius={[5,5,0,0]} isAnimationActive={false}>
        {data.map((item, index) => <Cell key={item.name} fill={colors[index % colors.length]}/>)}
      </Bar>
    </BarChart>
  </ResponsiveContainer>;
}
function Trend({ data, field }: { data: ChartData["timeline"]; field: "created" | "total" | "updated" }) {
  return <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 320, height: 210 }}>
    <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 4, left: -22 }} accessibilityLayer>
      <CartesianGrid stroke="#29382f" vertical={false}/>
      <XAxis dataKey="month" tick={axis} axisLine={false} tickLine={false} interval="preserveStartEnd"/>
      <YAxis tick={axis} axisLine={false} tickLine={false} allowDecimals={false}/>
      <Tooltip contentStyle={tooltip}/>
      <Area type="monotone" dataKey={field} stroke="#56d364" fill="#238636" fillOpacity={.28} isAnimationActive={false}/>
    </AreaChart>
  </ResponsiveContainer>;
}
export function AnalyticsCharts({ data }: { data: ChartData }) {
  const categories = (items: { name: string; count: number }[]) => items.map(item => ({ label: item.name, value: item.count }));
  const months = (field: "created" | "total" | "updated") => data.timeline.map(item => ({ label: item.month, value: item[field] }));
  return <section className="analytics-charts" aria-label="Repository charts">
    <ChartFrame title="Language distribution" description="Primary language by repository." rows={categories(data.languages)}><Bars data={data.languages}/></ChartFrame>
    <ChartFrame title="Stars distribution" description="Repositories grouped by star count." rows={categories(data.stars)}><Bars data={data.stars}/></ChartFrame>
    <ChartFrame title="Repository timeline" description="Repositories created each month, past year." rows={months("created")}><Trend data={data.timeline} field="created"/></ChartFrame>
    <ChartFrame title="Repository growth" description="Cumulative repositories in this report." rows={months("total")}><Trend data={data.timeline} field="total"/></ChartFrame>
    <ChartFrame title="Fork analysis" description="Original and forked repositories." rows={categories(data.forks)}><Bars data={data.forks}/></ChartFrame>
    <ChartFrame title="Activity overview" description="Repositories last updated each month." rows={months("updated")}><Trend data={data.timeline} field="updated"/></ChartFrame>
  </section>;
}
