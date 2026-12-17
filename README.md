# Heat Puzzleheaded

Personal portfolio and timeline site for **Frezy Ananta**, built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.

## Features

- **Home** — animated hero and overview cards using Motion and a text scramble effect.
- **Projects** — server-fetched GitHub repositories shown in two columns:
  - Old account: `alcyoneus-venv`
  - New account: `frezy-acestate`

  Each column has its own search input and links back to its GitHub profile.
- **Temporal Loom** — a TVA-inspired animated timeline:
  - Braided gold strands draw into view, fork into branch connectors, and keep idling with traveling glints and an aura pulse.
  - Desktop uses a draggable/scrollable horizontal track; mobile uses a vertical trunk with branching forks into each card.
  - Honors `prefers-reduced-motion`.
- **Games** — Steam profile summary, featured games, playtime, and achievement progress from the Steam Web API.
- **Contact** — contact form that opens the visitor's mail client, plus social links.
- **Theme** — hydration-safe light/dark toggle with persisted preference and a reduced-motion-aware wipe transition.

## Tech Stack

- [Next.js](https://nextjs.org/) 16
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Motion](https://motion.dev/) and [anime.js](https://animejs.com/)
- [Biome](https://biomejs.dev/) for linting and formatting
- GitHub REST API and Steam Web API

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

Create a `.env.local` file for Steam features:

```bash
STEAM_WEB_API_KEY=your_steam_web_api_key
```

Without a key, Steam sections fall back to their empty states.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run Biome lint checks |
| `npm run lint:fix` | Fix lint issues |
| `npm run format` | Format files with Biome |
| `npm run format:check` | Check formatting |
| `npm run check` | Run Biome lint and format checks |
| `npm run check:fix` | Apply Biome fixes |

## Configuration

Site-wide content lives in [`src/lib/config.ts`](src/lib/config.ts):

- `SITE_NAME` — site metadata title
- `CONTACT_EMAIL` — contact form and footer email
- `SOCIALS` — Instagram, GitHub, Steam, and email links
- `GITHUB_ACCOUNTS` — accounts shown on the Projects page
- `STEAM_VANITY`, `STEAM_FEATURED_GAMES`, `STEAM_FAVORITE_GAMES` — Steam profile and showcase configuration

Timeline milestones live in [`src/components/timeline/timelineData.ts`](src/components/timeline/timelineData.ts).

## Project Structure

```text
app/
  pages/
    contact/         Contact page
    games/           Steam showcase
    projects/        Two-account GitHub project grid
    temporal-loom/   Animated timeline page
  api/steam/status/  Live Steam status endpoint
  globals.css        Theme tokens, Loom styles, reduced-motion rules
  layout.tsx         Metadata, fonts, pre-hydration theme script
src/
  components/        Navbar, theme toggle, timeline, motion, Steam widgets
  lib/               Site config, GitHub/Steam helpers
  models/            Shared TypeScript models
```

## Deployment

The app is ready to deploy on the [Vercel Platform](https://vercel.com/new). Set `STEAM_WEB_API_KEY` in the project environment variables before deploying.
