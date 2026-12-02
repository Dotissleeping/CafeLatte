# CafeLatte

A vintage café music player and dual-turntable DJ experience for Windows.
Built with Electron, React, and TypeScript.

## Requirements

- Node.js (LTS recommended)
- Git

## Development

```bash
npm install
npm run dev
```

## Build (Windows)

```bash
npm run build:win
```

The installer is written to the `dist/` folder.

## Project layout

- `src/main` — Electron main process (windows, file access, database)
- `src/preload` — the only bridge between main and renderer
- `src/renderer` — React interface

## Status

Phase 1: project foundation and vintage café layout.
