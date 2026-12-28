"use client";

import Link from "next/link";

export default function ProfileError({ reset }: { error: Error; reset: () => void }) {
  return <main className="dashboard-error" role="alert">
    <h1>Unable to display this report</h1>
    <p>Something went wrong while preparing the public profile.</p>
    <div className="error-actions"><button className="secondary" onClick={reset}>Try again</button>
      <Link className="back-link" href="/">Return home</Link></div>
  </main>;
}
