# Tectriad

Website for **Tectriad** — founded by Rajarathinam M, Gowtham M, and Gary A — showcasing **Cinder UI**, **Callora**, **xpense-cloud**, **Streako**, and **Ethics Of Coding**.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8** (with React Compiler via Babel)
- **React Router DOM 7**
- **lottie-web** for the animated logo (`src/assets/logo.json`)

## Development

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build production assets to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the repository |
| `npm run deploy` | Build and publish `dist/` via `gh-pages` (`--dotfiles --nojekyll`) |

## Project Structure

```text
src/
├── assets/        # Team avatars (.jpg) and Lottie logo (logo.json)
├── components/    # Reusable UI sections, navbar, footer, icons, modals
├── data/          # Products, team/offerings, and tutorial video data
├── pages/         # Home, Tutorials, and Discuss pages
├── App.tsx        # Routing, theme handling, and layout shell
├── index.css      # Design tokens and global styles
├── main.tsx       # App entry point
└── types.ts       # Shared TypeScript types
```

## Deployment

Pushes to `main` automatically build and deploy `dist/` to GitHub Pages via [deploy-pages.yml](.github/workflows/deploy-pages.yml). Manual deployment is also available with `npm run deploy`.
