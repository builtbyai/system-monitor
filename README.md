# System Monitor

A desktop-style system control dashboard for Windows, built as a single-page React app.

It bundles the tools you normally reach for across half a dozen separate utilities — a
resource dashboard, process and service views, a security/ports panel, a disk cleaner, a
file search index, a media player, a markdown editor, and an email client — into one themeable,
keyboard-driven interface.

> **Status:** front-end demo. The UI is complete and interactive, but it currently renders
> representative sample data rather than reading a live machine. See [Roadmap](#roadmap) for the
> planned Electron/Tauri backend that wires the widgets to real telemetry.

## Why

I wanted a single pane of glass for the things I check most often on a workstation, with a UI
that feels closer to a modern app than the built-in Windows tooling. The project also doubles as
a playground for building a fairly large, well-structured React front end: feature-module
architecture, a resizable widget grid, theming with CSS variables, and persisted UI state.

## Features

- **Dashboard** — a grid of resizable widgets: system overview, CPU/memory performance charts
  (canvas-based), network activity, storage/disk health, live-updating logs, startup impact, and
  a quick-launch panel.
- **Processes** — process list with sortable columns and simulated live updates.
- **Services** — Windows-service-style status view (running / warning / stopped).
- **Security & Ports** — security posture summary and open-port overview.
- **System Cleaner** — categorized cleanup targets with per-item risk badges.
- **File Search** — an "Everything"-style instant file index with a parsed command/query syntax.
- **Media Player** — playlist-driven player wired to a sample video library.
- **Markdown Editor** — split-pane editor with a live-rendered preview.
- **Email Client** — a full three-pane mail UI (folders, labels, list, reading pane, compose modal).
- **Theming** — light/dark modes driven by CSS variables and React Context.
- **Keyboard-first** — shortcuts for every view (`Ctrl+1..5`, `Ctrl+M/E/N/P`, `Ctrl+B` to toggle
  the sidebar) plus number-key quick navigation.
- **Persistence** — theme, active view, and sidebar state are saved to `localStorage`.

A fuller breakdown of every module lives in [FEATURES.md](./FEATURES.md).

## Tech Stack

- **React 18** with **TypeScript 5**
- **Vite 5** for dev server and builds
- **CSS variables** for theming (no CSS framework)
- **React Context + localStorage** for state and persistence
- No backend — everything runs client-side against in-memory sample data

## Getting Started

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# type-check and build for production
npm run build

# preview the production build
npm run preview
```

On Windows you can also just run `./run.ps1`, which installs dependencies and starts the dev server.

## Architecture

The app is organized as feature modules under `src/features/`, each owning its own components,
styles, and sample data:

```
src/
├── App.tsx                 # shell: sidebar nav, routing between views, keyboard shortcuts
├── components/             # shared UI (Header, Sidebar, ThemeToggle, ResizableWidget)
├── context/                # ThemeContext
├── features/
│   ├── dashboard/          # resizable widget grid + widget components
│   ├── processes/          # process manager
│   ├── services/           # service status
│   ├── security/           # security & ports
│   ├── cleaner/            # system cleaner
│   ├── everything/         # file search index
│   ├── email/              # email client
│   ├── media/              # media player
│   └── markdown/           # markdown editor
└── utils/persistence.ts    # localStorage wrapper
```

Views are switched from a central `activeView` state in `App.tsx` rather than a router, which keeps
navigation, keyboard shortcuts, and persisted state in one place. Sample data is colocated with the
feature that consumes it (e.g. `features/dashboard/data.ts`), so swapping in a real data source later
is a per-module change rather than a rewrite.

## Roadmap

- Real system data via an Electron or Tauri backend (WMI / performance counters)
- WebSocket push for live metrics instead of interval-simulated updates
- Actionable process/service controls (kill, restart, enable/disable)

## Screenshots

> Regenerate from a local `npm run dev` session and drop them in `docs/`.


## Live Demo

_Live demo coming soon._ The app is fully client-side, so it can be built (`npm run build`) and
hosted as a static site (e.g. GitHub Pages).

## License

MIT — see [LICENSE](./LICENSE).
