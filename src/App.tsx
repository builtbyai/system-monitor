
import React, { useEffect, useState, useCallback } from 'react';
import './App.css';
import DashboardWidgets from './features/dashboard/DashboardWidgets';
import ProcessManager from './features/processes/ProcessManager';
import SystemServices from './features/services/SystemServices';
import SecurityStatus from './features/security/SecurityStatus';
import SystemCleaner from './features/cleaner/SystemCleaner';
import MarkdownEditor from './features/markdown/MarkdownEditor';
import MediaPlayer from './features/media/MediaPlayer';
import EverythingSearch from './features/everything/EverythingSearch';
import EmailClient from './features/email/EmailClient';
import { persistence } from './utils/persistence';
import { ThemeProvider } from './context/ThemeContext';

export type ThemeMode = 'light' | 'dark';
export type ViewType = 'dashboard' | 'email' | 'everything' | 'processes' | 'services' | 'security' | 'cleaner' | 'markdown' | 'media' | 'launcher';

export interface SystemData {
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
  gpus: Array<{ name: string; vram: number; driver: string; temp: number; usage: number }>;
  network: Array<{ name: string; ip: string; speed: number; mac?: string }>;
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
  startupApps: Array<{ name: string; command: string; enabled: boolean; impact: string }>;
  logs: Array<{ type: 'info' | 'warning' | 'error'; timestamp: string; message: string }>;
}

export const mockSystemData: SystemData = {
  computerName: 'WORKSTATION-01',
  userName: 'Administrator',
  reportDate: new Date().toISOString().replace('T', ' ').slice(0, 19),
  uptime: { days: 0, hours: 1, minutes: 9 },
  os: 'Microsoft Windows 11 Pro',
  processor: 'AMD Ryzen 9 7900X 12-Core',
  totalRAM: 63.2,
  usedRAM: 21.4,
  cpuLoad: 23,
  cpuTemp: 45,
  gpus: [
    { name: 'NVIDIA GeForce RTX 4080', vram: 16, driver: '546.33', temp: 52, usage: 35 },
  ],
  network: [
    { name: 'Ethernet', ip: '192.0.2.42', speed: 1, mac: '00:1A:2B:3C:4D:5E' },
    { name: 'vEthernet (WSL)', ip: '198.51.100.1', speed: 10, mac: '00:15:5D:XX:XX:XX' },
  ],
  drives: [
    { letter: 'C', label: 'Local C 4tb', total: 3725.25, free: 2247.04, used: 1478.21, usedPct: 39.68, type: 'SSD', health: 'Healthy', model: 'Samsung SSD 860 QVO 4TB', fileSystem: 'NTFS' },
    { letter: 'D', label: 'External D', total: 1854.36, free: 1399.76, used: 454.6, usedPct: 24.52, type: 'SSD', health: 'Healthy', model: 'Samsung PSSD T7', fileSystem: 'NTFS' },
    { letter: 'E', label: 'SATA', total: 3720.05, free: 838.16, used: 2881.89, usedPct: 77.47, type: 'HDD', health: 'Healthy', model: 'Hitachi HUS724040ALE641', fileSystem: 'NTFS' },
    { letter: 'L', label: 'New L NVME', total: 472.12, free: 136.6, used: 335.52, usedPct: 71.07, type: 'NVMe', health: 'Healthy', model: 'KPART512GBC2DVT', fileSystem: 'NTFS' },
    { letter: 'U', label: '500SATA', total: 465.27, free: 74.48, used: 390.79, usedPct: 83.99, type: 'HDD', health: 'Warning', model: 'Hitachi HDS721050CLA362', fileSystem: 'NTFS' },
    { letter: 'F', label: 'SYSTEM', total: 0.58, free: 0.56, used: 0.02, usedPct: 4.08, type: 'SSD', health: 'Healthy', model: 'System Reserved', fileSystem: 'NTFS' },
    { letter: 'T', label: 'New Volume', total: 232.88, free: 99.17, used: 133.71, usedPct: 57.41, type: 'SSD', health: 'Healthy', model: 'Generic SSD', fileSystem: 'NTFS' },
  ],
  startupApps: [
    { name: 'Discord', command: 'C:\\Users\\demo\\AppData\\Local\\Discord\\Update.exe', enabled: true, impact: 'High' },
    { name: 'Spotify', command: 'C:\\Users\\demo\\AppData\\Roaming\\Spotify\\Spotify.exe', enabled: true, impact: 'Medium' },
    { name: 'Steam', command: '"C:\\Program Files (x86)\\Steam\\steam.exe"', enabled: false, impact: 'High' },
    { name: 'OneDrive', command: 'C:\\Program Files\\Microsoft OneDrive\\OneDrive.exe', enabled: true, impact: 'Low' },
    { name: 'NVIDIA GeForce Experience', command: 'C:\\Program Files\\NVIDIA Corporation\\..', enabled: true, impact: 'Medium' },
    { name: 'Corsair iCUE', command: 'C:\\Program Files\\Corsair\\CORSAIR iCUE Software\\iCUE.exe', enabled: false, impact: 'High' },
  ],
  logs: [
    { type: 'info', timestamp: '2026-01-20 04:30:01', message: 'System check successful.' },
    { type: 'warning', timestamp: '2026-01-20 04:29:55', message: 'Drive U: approaching capacity threshold.' },
    { type: 'info', timestamp: '2026-01-20 04:25:12', message: 'Network adapter reconnected.' },
    { type: 'error', timestamp: '2026-01-20 04:20:33', message: 'Failed to update driver: timeout.' },
    { type: 'info', timestamp: '2026-01-20 04:15:00', message: 'Scheduled optimization completed.' },
    { type: 'warning', timestamp: '2026-01-20 04:10:22', message: 'High memory usage detected (85%).' },
  ],
};

const menuItems: { id: ViewType; label: string; shortcut: string; icon: JSX.Element }[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    shortcut: 'Ctrl+1',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="9" rx="1" />
        <rect x="14" y="3" width="7" height="5" rx="1" />
        <rect x="14" y="12" width="7" height="9" rx="1" />
        <rect x="3" y="16" width="7" height="5" rx="1" />
      </svg>
    )
  },
  {
    id: 'email',
    label: 'Email',
    shortcut: 'Ctrl+M',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    )
  },
  {
    id: 'everything',
    label: 'File Search',
    shortcut: 'Ctrl+E',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
    )
  },
  {
    id: 'processes',
    label: 'Processes',
    shortcut: 'Ctrl+2',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
      </svg>
    )
  },
  {
    id: 'services',
    label: 'Services',
    shortcut: 'Ctrl+3',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
      </svg>
    )
  },
  {
    id: 'security',
    label: 'Security & Ports',
    shortcut: 'Ctrl+4',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    )
  },
  {
    id: 'cleaner',
    label: 'System Cleaner',
    shortcut: 'Ctrl+5',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" />
        <line x1="10" y1="11" x2="10" y2="17" />
        <line x1="14" y1="11" x2="14" y2="17" />
      </svg>
    )
  },
  {
    id: 'markdown',
    label: 'MD Editor',
    shortcut: 'Ctrl+N',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14,2 14,8 20,8" />
        <path d="M9 13h6M9 17h3" />
      </svg>
    )
  },
  {
    id: 'media',
    label: 'Media Player',
    shortcut: 'Ctrl+P',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="5 3 19 12 5 21 5 3" />
      </svg>
    )
  },
];

function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [data] = useState<SystemData>(mockSystemData);
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      const savedTheme = await persistence.getItem('theme-mode');
      if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark') && isMounted) {
        setTheme(savedTheme);
      }
      const savedView = await persistence.getItem('active-view');
      if (savedView && isMounted) {
        setActiveView(savedView as ViewType);
      }
      const savedCollapsed = await persistence.getItem('sidebar-collapsed');
      if (savedCollapsed && isMounted) {
        setSidebarCollapsed(savedCollapsed === 'true');
      }
    })();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    persistence.setItem('theme-mode', theme);
  }, [theme]);

  useEffect(() => {
    persistence.setItem('active-view', activeView);
  }, [activeView]);

  useEffect(() => {
    persistence.setItem('sidebar-collapsed', sidebarCollapsed.toString());
  }, [sidebarCollapsed]);

  // Keyboard shortcuts
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // Don't trigger shortcuts when typing in inputs
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case '1':
          e.preventDefault();
          setActiveView('dashboard');
          break;
        case '2':
          e.preventDefault();
          setActiveView('processes');
          break;
        case '3':
          e.preventDefault();
          setActiveView('services');
          break;
        case '4':
          e.preventDefault();
          setActiveView('security');
          break;
        case '5':
          e.preventDefault();
          setActiveView('cleaner');
          break;
        case 'm':
        case 'M':
          e.preventDefault();
          setActiveView('email');
          break;
        case 'e':
        case 'E':
          e.preventDefault();
          setActiveView('everything');
          break;
        case 'n':
        case 'N':
          e.preventDefault();
          setActiveView('markdown');
          break;
        case 'p':
        case 'P':
          e.preventDefault();
          setActiveView('media');
          break;
        case 'b':
        case 'B':
          e.preventDefault();
          setSidebarCollapsed(prev => !prev);
          break;
      }
    }

    // Number keys without Ctrl for quick navigation
    if (!e.ctrlKey && !e.altKey && !e.metaKey) {
      const num = parseInt(e.key);
      if (num >= 1 && num <= 9) {
        const views: ViewType[] = ['dashboard', 'email', 'everything', 'processes', 'services', 'security', 'cleaner', 'markdown', 'media'];
        if (views[num - 1]) {
          setActiveView(views[num - 1]);
        }
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardWidgets data={data} />;
      case 'email':
        return <EmailClient />;
      case 'everything':
        return <EverythingSearch />;
      case 'processes':
        return <ProcessManager />;
      case 'services':
        return <SystemServices />;
      case 'security':
        return <SecurityStatus />;
      case 'cleaner':
        return <SystemCleaner />;
      case 'markdown':
        return <MarkdownEditor />;
      case 'media':
        return <MediaPlayer />;
      default:
        return <DashboardWidgets data={data} />;
    }
  };

  return (
    <ThemeProvider>
      <div className={`app ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        {/* Sidebar */}
        <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
          <div className="sidebar-header">
            <div className="sidebar-logo">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8M12 17v4" />
              </svg>
              {!sidebarCollapsed && <span>System Control</span>}
            </div>
            <button className="collapse-btn" onClick={() => setSidebarCollapsed(!sidebarCollapsed)} title="Toggle Sidebar (Ctrl+B)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {sidebarCollapsed ? (
                  <path d="M9 18l6-6-6-6" />
                ) : (
                  <path d="M15 18l-6-6 6-6" />
                )}
              </svg>
            </button>
          </div>

          <nav className="sidebar-nav">
            <div className="nav-section">
              {!sidebarCollapsed && <span className="nav-section-title">Navigation</span>}
              {menuItems.map((item, index) => (
                <button
                  key={item.id}
                  className={`nav-item ${activeView === item.id ? 'active' : ''}`}
                  onClick={() => setActiveView(item.id)}
                  title={sidebarCollapsed ? `${item.label} (${item.shortcut})` : undefined}
                >
                  <span className="nav-icon">{item.icon}</span>
                  {!sidebarCollapsed && (
                    <>
                      <span className="nav-label">{item.label}</span>
                      <span className="nav-shortcut">{index + 1}</span>
                    </>
                  )}
                </button>
              ))}
            </div>

            <div className="nav-section">
              {!sidebarCollapsed && <span className="nav-section-title">Quick Actions</span>}
              <button className="nav-item action" onClick={() => window.open('taskmgr:', '_blank')} title={sidebarCollapsed ? 'Task Manager' : undefined}>
                <span className="nav-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </span>
                {!sidebarCollapsed && <span className="nav-label">Task Manager</span>}
              </button>
              <button className="nav-item action" onClick={() => window.open('control:', '_blank')} title={sidebarCollapsed ? 'Control Panel' : undefined}>
                <span className="nav-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                  </svg>
                </span>
                {!sidebarCollapsed && <span className="nav-label">Control Panel</span>}
              </button>
              <button className="nav-item action" onClick={() => window.open('ms-settings:', '_blank')} title={sidebarCollapsed ? 'Settings' : undefined}>
                <span className="nav-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4" />
                  </svg>
                </span>
                {!sidebarCollapsed && <span className="nav-label">Settings</span>}
              </button>
            </div>
          </nav>

          <div className="sidebar-footer">
            <button className="theme-toggle-sidebar" onClick={toggleTheme} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                </svg>
              )}
              {!sidebarCollapsed && <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>}
            </button>
            {!sidebarCollapsed && (
              <div className="sidebar-version">
                <span>v3.0.0</span>
                <span className="version-label">System Dashboard Pro</span>
              </div>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <header className="main-header">
            <h1>{menuItems.find(m => m.id === activeView)?.label || 'Dashboard'}</h1>
            <div className="header-actions">
              <span className="system-info">{data.computerName} - {data.userName}</span>
              <button className="header-btn" onClick={toggleTheme}>
                {theme === 'dark' ? 'Light' : 'Dark'} Mode
              </button>
            </div>
          </header>
          <div className="view-content">
            {renderActiveView()}
          </div>
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
