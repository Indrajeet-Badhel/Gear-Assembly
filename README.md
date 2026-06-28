# Kumitate

Kumitate is a browser-based 3D gear and mechanical assembly workspace built with React, Vite, Three.js, and pnpm workspaces. It lets you place parts, transform them in a WebGL scene, preview measurements, and export a build as JSON.

## Features

- Interactive 3D assembly canvas powered by Three.js and React Three Fiber
- Part library with structure, power, connection, body, and special components
- Move, rotate, scale, duplicate, undo, redo, reset, and export controls
- Local Vite development server that works on Windows and can be opened from a phone on the same Wi-Fi network
- Optional Express API server with a health endpoint

## Requirements

- Windows 10/11, macOS, or Linux
- Node.js 24 recommended, matching the original Replit environment
- pnpm via Corepack
- A modern browser with WebGL enabled: Chrome, Edge, Firefox, or Safari

## Quick Start on Windows

Open PowerShell in the project folder and run:

```powershell
corepack enable
pnpm install
pnpm run dev
```

The app will start at:

```text
http://localhost:5173
```

If another app is already using port `5173`, start with a different port:

```powershell
$env:PORT=5174; pnpm run dev
```

## Open on a Mobile Phone

1. Connect your phone and PC to the same Wi-Fi network.
2. Find your PC's local IPv4 address:

```powershell
ipconfig
```

3. Keep `pnpm run dev` running on the PC.
4. On your phone, open:

```text
http://YOUR-PC-IP:5173
```

Example:

```text
http://192.168.1.25:5173
```

If the page does not load, allow Node.js through Windows Defender Firewall for private networks.

## Available Commands

| Command | Description |
| --- | --- |
| `pnpm run dev` | Start the Kumitate frontend locally |
| `pnpm run dev:app` | Same as `pnpm run dev` |
| `pnpm run dev:api` | Build and start the optional API server on port `5000` |
| `pnpm run typecheck` | Type-check the full workspace |
| `pnpm run build` | Type-check and build all packages |
| `pnpm run build:app` | Build only the Kumitate frontend |
| `pnpm run preview` | Preview the production frontend build |

## Project Structure

```text
artifacts/kumitate/        Main React + Vite 3D frontend
artifacts/api-server/      Optional Express API server
lib/api-client-react/      Generated React API client
lib/api-spec/              OpenAPI contract and codegen setup
lib/api-zod/               Generated Zod API schemas
lib/db/                    Drizzle database package
scripts/                   Workspace helper scripts
```

## Environment Variables

| Variable | Default | Used by | Description |
| --- | --- | --- | --- |
| `PORT` | `5173` for frontend, `5000` for API | Vite/API | Local server port |
| `BASE_PATH` | `/` | Vite | Base path for hosted deployments |
| `LOG_LEVEL` | `info` | API | API logging level |
| `DATABASE_URL` | none | DB package | PostgreSQL connection string for database commands |

## Notes for Local Development

- This project uses pnpm workspaces. Use `pnpm install`, not `npm install` or `yarn install`.
- The Vite dev server binds to `0.0.0.0`, so it can be reached from other devices on your local network.
- The frontend is the main app experience. The API server is currently separate and optional for local UI work.
- WebGL is required. If the canvas is blank, update your browser or enable hardware acceleration.

## Production Build

Create a production build with:

```powershell
pnpm run build
```

Preview the built frontend locally:

```powershell
pnpm run preview
```
