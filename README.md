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

## Self-hosting on a local server (Raspberry Pi, home lab, etc.)

The production setup uses a multi-stage Docker build (Node compiles the app, nginx serves it). No Node process runs at runtime — just a small nginx container.

### Prerequisites

- Docker installed on the server
- Git
- A way to reach the server on your network (Tailscale, local IP, etc.)

### First-time setup

```bash
git clone <repo-url>
cd chef-claude

# Infrastructure config (port, Node version, certs path, etc.)
cp docker.env-example docker.env
# Edit HOST_PORT — use 443 if available, or any free port (e.g. 8443)
# CERTS_PATH should match where you store the SSL certs

# App secrets
cp env-example .env
# Add your real VITE_ANTHROPIC_API_KEY
```

> **Note:** `VITE_` variables are baked into the JS bundle at build time. The key will be visible in the browser to anyone who can reach the app — keep it behind a VPN or firewall.

### Build and start

```bash
make prod-build   # builds the Docker image (a few minutes on first run)
make prod-up      # starts nginx, restarts automatically on reboot
```

The app is now available at `http://<server-ip>:<HOST_PORT>`.

### Updating

```bash
git pull
make prod-build   # rebuild the image with the new code
make prod-up      # recreate the container
```

### Useful commands

```bash
make prod-logs    # tail nginx logs
make prod-down    # stop the container
```
