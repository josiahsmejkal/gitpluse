# GitPluse

Explore public GitHub activity, understand a transparent score, and embed a dynamic SVG badge in your README.

## Get started

1. Sign in with GitHub to open your GitPluse dashboard.
2. Explore your score, category breakdown, achievements, and repository charts.
3. Open your public profile from the dashboard to see the badge preview.
4. Copy the Markdown.
5. Paste the Markdown into your GitHub profile README and save your changes. The badge links back to your GitPluse report.

For example, a badge for `octocat` looks like this after replacing the domain with your deployed GitPluse address.

```markdown
[![GitPluse](https://your-domain.example/api/badge/octocat)](https://your-domain.example/u/octocat)
```

## How it works

GitPluse uses public GitHub profile and repository data to calculate a score from 0 to 100. Each report explains the points earned across profile, repositories, activity, README, and community categories.

Each profile has a dynamic SVG badge and a report explaining the score. Reports also show language distribution, repository trends, and recent repository updates.

## What the score means

The score summarizes sampled public metadata. It is a useful signal of repository activity and profile completeness. It does not establish identity or developer skill. Large accounts may have repositories outside the sample.

## Who can see your report

Sign in to view your dashboard. Profile reports and badge URLs remain public and use public GitHub data.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). See `.env.example` for optional project configuration. GitHub's public API rate limits can affect searches and reports.

## PostgreSQL database

GitPluse can use Vercel Postgres/Neon or Supabase PostgreSQL. Configure one of:

- `POSTGRES_URL`
- `POSTGRES_PRISMA_URL`
- `DATABASE_URL`
- `SUPABASE_DATABASE_URL`

Run `supabase/migrations/001_gitpulse_streak.sql` in the selected database's SQL editor. The migration uses standard PostgreSQL.

## Local GitHub OAuth

For separate local and production GitHub OAuth apps, configure:

- `AUTH_GITHUB_ID_LOCAL`
- `AUTH_GITHUB_SECRET_LOCAL`

The local OAuth app callback URL must be `http://localhost:3000/api/auth/callback/github`.
Production uses `AUTH_GITHUB_ID` and `AUTH_GITHUB_SECRET` with the production callback URL.

## Badge design

The badge uses a dark contribution grid, a green pixel mark, and a score display. Deploy GitPluse to a public domain before copying the embed into a GitHub README.

```markdown
[![GitPluse](https://your-domain.example/api/badge/username)](https://your-domain.example/u/username)
```

## Routes

- `/u/{username}` displays a public profile report.
- `/api/profile/{username}` returns a public profile report as JSON.
- `/api/analytics/{username}` returns public analytics.
- `/api/badge/{username}` returns an SVG badge.
- `/settings` offers Dark, Light, and System appearance preferences.

## Development

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

Deploy to Vercel using the Next.js preset. Public data is cached to reduce repeated GitHub API requests.

## Project structure

- `app/` contains pages and API routes.
- `components/` contains reusable dashboard, chart, badge, and interface components.
- `lib/github/` contains public GitHub data services.
- `lib/pulse-score.ts` and `lib/badge.ts` define scoring and SVG rendering.
- `public/` contains static assets.

## License

MIT. See [LICENSE](LICENSE).
