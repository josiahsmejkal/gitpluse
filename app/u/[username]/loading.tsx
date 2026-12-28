export default function LoadingProfile() {
  return <div className="shell profile-loading" role="status" aria-label="Loading public profile">
    <div className="skeleton skeleton-line wide" aria-hidden="true"/>
    <div className="panel skeleton-panel" aria-hidden="true"><div className="skeleton skeleton-block"/></div>
    <div className="panel skeleton-panel" aria-hidden="true"><div className="skeleton skeleton-block"/></div>
    <span className="sr-only">Loading public profile…</span>
  </div>;
}
