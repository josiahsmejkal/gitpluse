# GitPulse

GitPulse turns public GitHub profile metrics into a dynamic SVG badge for a README. The interface is dark-first and works on mobile.

## Run locally

Install Node.js 20.9 or newer, then run:

```sh
npm install
npm run dev
```

Open http://localhost:3000 and enter a GitHub username. The profile page shows the score, its inputs, and a copyable Markdown embed.

<<<<<<< HEAD
The social dock links to josiahsmejkal's public accounts by default. Its optional social settings are listed in `.env.example`.
=======
To connect the social dock, copy `.env.example` to `.env.local` and fill in the public LinkedIn, Instagram and portfolio URLs and your Gmail address. GitHub links to josiahsmejkal by default. Unconfigured links appear dimmed and cannot be opened. Restart the development server after editing the file.
>>>>>>> c7190b96957c225c5349e334736abb6005685b34

## Scope

This version reads public GitHub REST data without requiring an account. GitHub OAuth, GraphQL and persistent verification records are not implemented. A score describes public activity and repository metadata and does not establish identity or developer skill. GitHub's anonymous API limits can affect availability.

## Score

The score is rounded to the nearest integer and capped at 100.

- Public repositories: two points each, up to 40.
- Account age: four points per year, up to 20.
- License coverage: fraction of sampled original repositories with a license, times 20.
- Stars: one point per star on sampled original repositories, up to 20.

The sample contains up to 100 recently updated public repositories, excluding forks. Data is cached for 15 minutes. The displayed analysis date is the current UTC date.

## Routes

<<<<<<< HEAD
- `/u/{username}` displays a public profile. Existing `/{username}` links redirect there.
- `/api/profile/{username}` returns the public profile report as JSON.
=======
- `/{username}` displays a public profile.
>>>>>>> c7190b96957c225c5349e334736abb6005685b34
- `/api/badge/{username}` returns an SVG image.

The copied embed uses the current site's origin. Deploy to a public domain before adding it to a GitHub README.

## Build and deploy

```sh
npm run typecheck
npm run build
npm start
```

Import the repository into Vercel using the Next.js preset. No environment variables or database are required for the public-data implementation.

## Structure

<<<<<<< HEAD
- `app/` contains pages, layouts and API routes.
- `components/landing/` contains the homepage search and wordmark.
- `components/badge/` contains the Markdown copy control.
- `components/social/` contains the social dock and its motion.
- `components/effects/` contains the grid and scroll effects.
- `components/ui/` contains shared branding, document pages and footer.
- `lib/github.ts`, `lib/score.ts` and `lib/badge.ts` handle public data, scoring and SVG rendering.
- `lib/profile.ts` combines the public data and score.
- `public/` contains static assets and `scripts/` contains the PNG export script.
=======
- `app/` contains pages and the badge route.
- `components/` contains the navigation, search and copy controls.
- `lib/profile.ts` fetches public metrics and calculates the score.
>>>>>>> c7190b96957c225c5349e334736abb6005685b34

## License

MIT. See [LICENSE](LICENSE).
