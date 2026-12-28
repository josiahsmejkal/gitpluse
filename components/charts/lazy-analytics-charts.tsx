"use client";

import dynamic from "next/dynamic";
import type { buildChartData } from "@/lib/chart-data";

export function ChartsSkeleton() {
  return <section className="analytics-charts" aria-label="Loading repository charts" aria-busy="true">
    {Array.from({ length: 6 }, (_, index) => <div key={index} className="panel skeleton-panel" aria-hidden="true">
      <div className="skeleton skeleton-line"/><div className="skeleton skeleton-block"/>
    </div>)}
  </section>;
}

const AnalyticsCharts = dynamic(() => import("./analytics-charts").then(module => module.AnalyticsCharts), {
  ssr: false,
  loading: ChartsSkeleton
});

export function LazyAnalyticsCharts({ data }: { data: ReturnType<typeof buildChartData> }) {
  return <AnalyticsCharts data={data}/>;
}
