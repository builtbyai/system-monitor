# Dashboard v3 - Complete Feature Set

**Version**: 3.0.0
**Framework**: React 18 + TypeScript + Vite
**Status**: Front-end demo (UI driven by representative sample data; see roadmap for live data integration)

---

## Core Architecture

### Tech Stack
- **Frontend**: React 18.2.0 with TypeScript 5.3+
- **Build Tool**: Vite 5.0+
- **Styling**: CSS Modules with CSS Variables (theming)
- **State**: React Context + localStorage persistence
- **Type Safety**: Full TypeScript coverage

### Project Structure
```
dashboard_v3/
├── src/
│   ├── App.tsx                    # Main app with sidebar navigation
│   ├── App.css                    # Sidebar and layout styles
│   ├── components/                # Shared components
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── ResizableWidget.tsx
│   │   └── ThemeToggle.tsx
│   ├── features/                  # Feature modules
│   │   ├── dashboard/             # Dashboard widgets (resizable)
│   │   ├── email/                 # Email client
│   │   ├── everything/            # File search (Everything-style)
│   │   ├── processes/             # Process manager
│   │   ├── services/              # System services
│   │   ├── security/              # Security status
│   │   ├── cleaner/               # System cleaner
│   │   ├── markdown/              # Markdown editor
│   │   └── media/                 # Media player
│   ├── utils/
│   │   └── persistence.ts         # localStorage persistence layer
│   └── context/
│       └── ThemeContext.tsx       # Theme provider (dark/light)
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## Feature Modules

### 1. Dashboard Widgets (Resizable Grid)

**Location**: `src/features/dashboard/`

**Widgets Available**:
| Widget | Description | Default Size |
|--------|-------------|--------------|
| Quick Launch | App launcher shortcuts | 12x2 |
| System Overview | CPU, RAM, uptime info | 4x4 |
| Performance | Real-time CPU/Memory charts | 8x4 |
| Storage | Drive usage visualization | 12x3 |
| Network | Network adapter status | 4x4 |
| Startup Apps | Startup program manager | 4x4 |
| Logs & Alerts | System log viewer | 4x4 |

**Features**:
- Drag-and-drop widget repositioning (edit mode)
- Resizable widgets with min constraints
- 12-column responsive grid system
- Layout persistence to localStorage
- Toggle widget visibility

**Sub-components**:
- `SystemOverviewWidget.tsx` - System stats display
- `PerformanceWidget.tsx` - Real-time charts (canvas-based)
- `StorageWidget.tsx` - Drive usage bars
- `NetworkWidget.tsx` - Network adapter info
- `StartupWidget.tsx` - Startup app management
- `LogsWidget.tsx` - Log viewer with filtering
- `QuickLaunchWidget.tsx` - App launcher

---

### 2. Media Player (Netflix-style)

**Location**: `src/features/media/MediaPlayer.tsx`

**Features**:
- Netflix-inspired UI with hero section and category rows
- URL input supporting multiple sources:
  - YouTube videos (auto-embed)
  - Direct video files (.mp4, .avi, .mkv, .webm, etc.)
  - Real-Debrid streaming links
  - Audio files (.mp3, .wav, .flac, etc.)
- Full video player controls:
  - Play/Pause, seek bar, volume
  - Time display (current/total)
  - Fullscreen mode
  - Open in VLC option
- Recent URLs history (localStorage)
- Category browsing: Continue Watching, Trending, Top 10, etc.
- Hover card expansion with video details
- Sample video library (Google hosted samples)

**Keyboard Shortcuts**:
| Key | Action |
|-----|--------|
| Space | Play/Pause |
| Left/Right | Seek -/+ 10s |
| F | Fullscreen |
| Escape | Exit fullscreen |

---

### 3. File Search (Everything-style)

**Location**: `src/features/everything/EverythingSearch.tsx`

**Features**:
- Real-time search with 100ms debounce
- Command-line interface support (80+ commands)
- Search options:
  - Case sensitive (`-case`)
  - Whole word (`-ww`)
  - Regex (`-regex`)
  - Path matching (`-matchpath`)
  - Diacritics (`-diacritics`)
- View modes: Details table / Thumbnails grid
- Sortable columns: Name, Path, Size, Modified
- Search history with arrow key navigation
- Performance metrics display (search time, results count)
- File type icons with color coding
- Mock database with 500+ files

**Command Examples**:
```
-case filename       # Case-sensitive search
-regex .*\.tsx$      # Regex pattern
-path C:\Users       # Search in path
-sort size -desc     # Sort by size descending
-help                # Show command reference
```

---

### 4. Process Manager

**Location**: `src/features/processes/ProcessManager.tsx`

**Features**:
- Real-time process list with live updates (2s interval)
- Columns: PID, Name, CPU%, Memory, Status, User
- Search/filter by name, description, or PID
- Sortable columns with direction toggle
- Process selection highlighting
- Total CPU/Memory usage display
- Status indicators (running/suspended/idle)

---

### 5. System Services

**Location**: `src/features/services/SystemServices.tsx`

**Features**:
- Windows service listing
- Service status (Running/Stopped)
- Start type (Auto/Manual/Disabled)
- Start/Stop/Restart controls
- Service filtering and search
- Status color coding

---

### 6. Security Status

**Location**: `src/features/security/SecurityStatus.tsx`

**Features**:
- Windows Defender status
- Firewall status
- Open ports monitoring
- Security recommendations
- Quick action buttons

---

### 7. System Cleaner

**Location**: `src/features/cleaner/SystemCleaner.tsx`

**Features**:
- Temp files analysis
- Browser cache detection
- System cache cleanup
- Space reclamation estimates
- One-click cleanup option

---

### 8. Markdown Editor

**Location**: `src/features/markdown/MarkdownEditor.tsx`

**Features**:
- Split-pane editor with live preview
- Syntax highlighting
- Common markdown toolbar
- File save/load support
- Full-screen editing mode

---

### 9. Email Client

**Location**: `src/features/email/EmailClient.tsx`

**Features**:
- Email inbox view
- Folder navigation (Inbox, Sent, Drafts, etc.)
- Compose new email
- Email threading
- Placeholder for IMAP/SMTP integration

---

## Navigation & UI

### Sidebar Navigation

**Menu Items** (with keyboard shortcuts):
| View | Shortcut | Icon |
|------|----------|------|
| Dashboard | Ctrl+1 or 1 | Grid |
| Email | Ctrl+M or 2 | Envelope |
| File Search | Ctrl+E or 3 | Magnifier |
| Processes | Ctrl+2 or 4 | CPU chip |
| Services | Ctrl+3 or 5 | Gear |
| Security | Ctrl+4 or 6 | Shield |
| System Cleaner | Ctrl+5 or 7 | Trash |
| MD Editor | Ctrl+N or 8 | Document |
| Media Player | Ctrl+P or 9 | Play |

**Quick Actions**:
- Task Manager (taskmgr:)
- Control Panel (control:)
- Settings (ms-settings:)

**Sidebar Features**:
- Collapsible with Ctrl+B
- Icon-only mode when collapsed
- Theme toggle in footer
- Version info display

---

## Theming

### Theme Support
- **Dark mode** (default): Deep blue/gray palette
- **Light mode**: Clean white/gray palette

### CSS Variables
```css
--bg-primary      /* Main background */
--bg-secondary    /* Card/panel background */
--bg-tertiary     /* Elevated elements */
--text-primary    /* Main text */
--text-secondary  /* Muted text */
--accent-blue     /* Primary accent */
--accent-green    /* Success/positive */
--accent-red      /* Error/danger */
--accent-yellow   /* Warning */
--accent-purple   /* Special elements */
--accent-cyan     /* Info/links */
```

### Persistence
- Theme preference saved to localStorage
- Auto-loads on startup

---

## Persistence Layer

**Location**: `src/utils/persistence.ts`

**API**:
```typescript
persistence.setItem(key: string, value: string): Promise<void>
persistence.getItem(key: string): Promise<string | null>
persistence.removeItem(key: string): Promise<void>
persistence.clear(): Promise<void>
```

**Persisted Data**:
- `theme-mode`: light/dark preference
- `active-view`: Last active view
- `sidebar-collapsed`: Sidebar state
- `dashboard-layout`: Widget positions/sizes
- `search-history`: File search history
- `recentMediaUrls`: Recent media URLs

---

## System Data Model

**Location**: `src/App.tsx` (SystemData interface)

```typescript
interface SystemData {
  computerName: string;
  userName: string;
  reportDate: string;
  uptime: { days: number; hours: number; minutes: number };
  os: string;
  processor: string;
  totalRAM: number;
  usedRAM: number;
  cpuLoad: number;
  cpuTemp: number;
  gpus: Array<{
    name: string;
    vram: number;
    driver: string;
    temp: number;
    usage: number;
  }>;
  network: Array<{
    name: string;
    ip: string;
    speed: number;
    mac?: string;
  }>;
  drives: Array<{
    letter: string;
    label: string;
    total: number;
    free: number;
    used: number;
    usedPct: number;
    type: string;
    health: string;
    model?: string;
    fileSystem?: string;
  }>;
  startupApps: Array<{
    name: string;
    command: string;
    enabled: boolean;
    impact: string;
  }>;
  logs: Array<{
    type: 'info' | 'warning' | 'error';
    timestamp: string;
    message: string;
  }>;
}
```

---

## Development

### Scripts
```bash
npm run dev      # Start dev server (Vite)
npm run build    # Production build (tsc + vite)
npm run preview  # Preview production build
```

### Quick Start
```bash
cd C:\Temp\dashboard_v3
npm install
npm run dev
```

---

## Enhancement Roadmap

### Planned Features
- [ ] Real system data integration (Electron/Tauri backend)
- [ ] WebSocket real-time updates
- [ ] Plugin system for custom widgets
- [ ] Export/import dashboard layouts
- [ ] Multi-monitor support
- [ ] Notification system
- [ ] System tray integration
- [ ] Auto-refresh intervals configuration

### Video Player Enhancements
- [ ] Video.js + VHS integration for HLS/DASH
- [ ] Local file browser (Y:\NEW MOVIE SYNC)
- [ ] Plex Media Server integration
- [ ] Subtitle support (.srt, .vtt)
- [ ] Picture-in-picture mode
- [ ] Playlist management

---

## File Reference

### Core Files
| File | Purpose |
|------|---------|
| `src/App.tsx` | Main app, routing, mock data |
| `src/App.css` | Global styles, sidebar |
| `src/index.tsx` | React entry point |
| `vite.config.ts` | Vite configuration |
| `tsconfig.json` | TypeScript configuration |

### Feature Modules (51 files)
- Dashboard: 15 files (widgets, components, styles)
- Media Player: 2 files
- Everything Search: 2 files
- Process Manager: 2 files
- Services: 2 files
- Security: 2 files
- Cleaner: 2 files
- Markdown Editor: 2 files
- Email Client: 2 files

---

**Generated**: 2026-01-20
**Dashboard Version**: 3.0.0
