import type { Achievement } from "@/lib/achievements";

export function Achievements({ items }: { items: Achievement[] }) {
  return <section className="panel achievement-panel" aria-label="GitPluse achievements">
    <div className="panel-heading"><div><p className="section-kicker">Milestones</p><h2>Achievements</h2></div>
      <span>{items.filter(item => item.earned).length} earned</span></div>
    <div className="achievement-grid">{items.map(item =>
      <article className={`achievement-card${item.earned ? " earned" : ""}`} key={item.id}>
        <span className="achievement-mark" aria-hidden="true">{item.earned ? "✦" : "◇"}</span>
        <div><h3>{item.title}</h3><p>{item.description}</p>
          <span className="achievement-status">{item.earned ? "Earned" : `${Math.min(item.current, item.target)} / ${item.target}`}</span>
        </div>
      </article>
    )}</div>
  </section>;
}
