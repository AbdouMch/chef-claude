# Chef Claude

A React learning project built as part of the [Scrimba Learn React](https://scrimba.com/learn-react-c0e) course.

The app lets you add ingredients you have on hand. Once you have at least 4, it generates a recipe suggestion powered by the Claude AI API.

## Tech stack

- **React 19** with TypeScript (strict mode)
- **Vite** for bundling and dev server
- **CSS Modules** for scoped component styles
- **Docker** for a reproducible dev environment (Node 22 Alpine)

## Code quality

- **ESLint** — static analysis with TypeScript and React hooks rules
- **Prettier** — opinionated formatter (pinned version, configured in `.prettierrc`)
- **Husky + lint-staged** — pre-commit hooks that run ESLint and Prettier on staged files automatically

## Running locally

```bash
npm install
npm run dev       # dev server at localhost:5173
npm run build     # type-check + production build
npm run lint      # ESLint
npm run format    # Prettier — format all files under src/
```

Or with Docker (recommended — no local Node required):

```bash
make up     # start container, app at localhost:5173
make logs   # tail the dev server
make down   # stop
```

## Project status

Active — Claude API integration in progress.
