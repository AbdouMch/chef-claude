# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

**Local development:**

```bash
npm run dev       # Start Vite dev server
npm run build     # Type-check + production build (tsc -b && vite build)
npm run lint      # ESLint
npm run preview   # Preview production build
```

**Docker-based development (preferred):**

```bash
make up           # Start container (node:22-alpine), app served at localhost:5173
make down         # Stop containers
make logs         # Tail dev server logs
make shell        # Shell into container
make install      # npm install inside container
make add PKG=...  # Install a package inside container
make build        # Production build inside container
make clean        # Stop containers and wipe node_modules volume
```

Docker config lives in `docker.env` (ports, Node version, user IDs) and `docker-compose.yaml`.

## Architecture

**Chef Claude** is a React 19 + TypeScript + Vite SPA. Users add ingredients to a list; once they have more than 3, a "Get a recipe" button appears that triggers a recipe suggestion from Claude (currently hardcoded, intended to call the Claude API).

**State flow:**

- `Main` owns all state: the `ingredients` array and `recipeShown` boolean.
- `IngredientsList` receives `ingredients` + `toggleRecipeShown`; renders the list and conditionally shows the recipe CTA button (requires >3 ingredients).
- `ClaudeRecipe` is shown when `recipeShown` is true; this is where the Claude API integration will live.

**Path alias:** `@` resolves to `./src` (configured in `vite.config.ts`).

**Component conventions:** Each component lives in `src/components/<Name>/`, exports a default from `<Name>.tsx`, and re-exports via `index.ts`. CSS Modules (`.module.css`) are used where component-scoped styles are needed.

There are no tests configured yet.
