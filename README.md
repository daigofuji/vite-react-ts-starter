# vite-react-ts-starter

Personal starter template for quick React projects. Clone, configure, ship.

## Includes

- **Vite** + **React** + **TypeScript** (Oxc via `@vitejs/plugin-react`). See `package.json` for current versions
- **Node 26 LTS**, pinned in `.nvmrc` (CI reads the same file)
- **Tailwind CSS v4** — configured in CSS, no config file
- **Biome** — lint + format in one tool (replaces ESLint + Prettier)
- **Libre Franklin** — via Google Fonts, set as the default font
- **Google Analytics** (`gtag`) — opt-in via env var, no requests if unset
- **GitHub Pages** — auto-deploy via GitHub Actions (official Pages action)
- **CI workflow**: lint + typecheck run on every PR and must pass before deploy runs

## Usage

1. Click **Use this template** on GitHub to create your new repo
2. Clone, `nvm use`, and `npm install`
3. Copy `.env.example` to `.env.local` and set `VITE_GA_ID` (optional)
4. `npm run dev`
5. Push to `main` — CI lints, then deploys to GitHub Pages

> The `base` URL for GitHub Pages is auto-detected from `GITHUB_REPOSITORY` in CI (`/<repo-name>/`). No manual config needed for a normal project site. For a custom domain, see below.

## First deploy — one-time setup

Before the first push, go to **Settings → Pages** and set:

- Source: `GitHub Actions`

That's it — no `gh-pages` branch needed. The deploy job uses OIDC via the official `actions/deploy-pages` action.

## Custom domain or `user.github.io` repo

These serve from the root, so the default `/<repo-name>/` base would break every asset (blank page, green deploy).

1. **Settings → Secrets and variables → Variables → New repository variable**: name `VITE_BASE`, value `/`
2. For a custom domain, also set it in **Settings → Pages → Custom domain** (no `CNAME` file needed with the Actions deploy)

`VITE_BASE` must start and end with `/`. The build fails with a clear error if it doesn't.

## Google Analytics

GA only loads if `VITE_GA_ID` is set. No env var = no network requests.

**Locally:** add to `.env.local`:

```sh
VITE_GA_ID=G-XXXXXXXXXX
```

**In CI:** add as a GitHub Actions variable — **Settings → Secrets and variables → Variables → New repository variable**, name it `VITE_GA_ID`.

## Scripts

| Command                     | What it does                                        |
| --------------------------- | --------------------------------------------------- |
| `npm start` / `npm run dev` | Start dev server                                    |
| `npm run build`             | TypeScript check + Vite build                       |
| `npm run preview`           | Preview production build locally                    |
| `npm run typecheck`         | TypeScript check only, no build (used in CI)        |
| `npm run lint`              | Check only — fails if anything's wrong (used in CI) |
| `npm run lint:fix`          | Apply safe lint + format fixes                      |
| `npm run format`            | Apply format fixes only, no lint rules              |

## Font

Libre Franklin is set as the default `font-sans` via Tailwind's `@theme`, so it applies to the entire app without any extra class:

```css
/* src/index.css */
@theme {
  --font-sans: "Libre Franklin", ui-sans-serif, system-ui, sans-serif;
}
```

**Swapping to another Google Font** takes two edits:

1. `index.html`: replace the `fonts.googleapis.com/css2?family=...` URL with the one from [fonts.google.com](https://fonts.google.com) (pick the family, then "Get embed code").
2. `src/index.css`: replace `"Libre Franklin"` in `--font-sans` with the new family name, exactly as Google spells it.

**Adding a second font** (e.g. a serif for headlines): add `&family=...` to the same URL, then define another token like `--font-serif: "Source Serif 4", ui-serif, serif;` in `@theme`. Tailwind turns it into a `font-serif` class automatically.

## Maintenance notes

**TypeScript 7**: `tsc` is the native (Go) compiler and is used only for `npm run typecheck` / `build`. Vite (Oxc) and Biome don't depend on it. TS 7 ships no programmatic API yet, so editor tooling that loads TypeScript from `node_modules` may need TS 6 (`@typescript/typescript6`). Ambient types are opt-in (TS 6+ defaults `types` to `[]`), so add new ones to `types` in `tsconfig.app.json`.

**Biome schema**: `biome.json` points `$schema` at the installed package (`./node_modules/@biomejs/biome/configuration_schema.json`), so editor autocomplete always matches the installed version. No manual sync needed when upgrading. For a major Biome upgrade, bump the version in `package.json`, `npm install`, then run `npx biome migrate --write`.
