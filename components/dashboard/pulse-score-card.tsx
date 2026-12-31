import type { calculatePulseScore } from "@/lib/pulse-score";

export function PulseScoreCard({ result }: { result: ReturnType<typeof calculatePulseScore> }) {
  return <section className="panel pulse-score-card" aria-label="GitPluse score breakdown">
    <div className="panel-heading">
      <div><p className="section-kicker">GitPluse score</p><h2>Profile insights</h2></div>
      <div className="score-total"><strong>{result.score}</strong><span>/ 100</span><b>{result.grade}</b></div>
    </div>
    <p className="empty-copy">A transparent public-data score. It does not certify identity or skill.</p>
    <div className="score-breakdown">{result.breakdown.map(category =>
      <div key={category.label}>
        <div className="score-row"><strong>{category.label}</strong><span>{category.points}/{category.max}</span></div>
        <div className="health-bar"><span style={{ width: `${category.points / category.max * 100}%` }}/></div>
        <p>{category.reason}</p>
      </div>
    )}</div>
  </section>;
}
