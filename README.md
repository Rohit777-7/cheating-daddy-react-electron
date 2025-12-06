# cheating-daddy — React + Electron fork

This fork replaces the original Lit frontend with a Vite + React frontend and wires Electron (Electron Forge) to load the app in dev and production.

## What I changed
- Added a Vite + React frontend under `/frontend`.
- Updated `main.js` (root) to load the Vite dev server in development and `frontend/dist/index.html` in production.
- Set `frontend/vite.config.js` `base: './'` so production assets load correctly inside Electron.
- Updated root `package.json` to support dev and build flows.

## Quick start (development — hot reload)
1. Install dependencies (root and frontend):
   ```bash
   npm install
   cd frontend && npm install
