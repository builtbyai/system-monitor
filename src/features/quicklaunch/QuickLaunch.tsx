
import React, { useState } from 'react';
import './QuickLaunch.css';

interface QuickApp {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  description: string;
  shortcut?: string;
}

const defaultApps: QuickApp[] = [
  {
    id: 'explorer',
    name: 'Explorer',
    description: 'File Explorer',
    color: '#f59e0b',
    shortcut: 'Win+E',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" />
      </svg>
    ),
  },
  {
    id: 'terminal',
    name: 'Terminal',
    description: 'Windows Terminal',
    color: '#8b5cf6',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </svg>
    ),
  },
  {
    id: 'settings',
    name: 'Settings',
    description: 'System Settings',
    color: '#3b82f6',
    shortcut: 'Win+I',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
      </svg>
    ),
  },
  {
    id: 'taskmgr',
    name: 'Task Manager',
    description: 'View processes',
    color: '#10b981',
    shortcut: 'Ctrl+Shift+Esc',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    id: 'controlpanel',
    name: 'Control Panel',
    description: 'System control',
    color: '#ef4444',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    id: 'diskmgmt',
    name: 'Disk Manager',
    description: 'Disk management',
    color: '#00d4ff',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
  },
  {
    id: 'devicemgr',
    name: 'Device Manager',
    description: 'Hardware devices',
    color: '#f97316',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
      </svg>
    ),
  },
  {
    id: 'powershell',
    name: 'PowerShell',
    description: 'PowerShell 7',
    color: '#2563eb',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M6 8l4 4-4 4M12 16h6" />
      </svg>
    ),
  },
];

const QuickLaunch: React.FC = () => {
  const [hoveredApp, setHoveredApp] = useState<string | null>(null);

  const handleLaunch = (app: QuickApp) => {
    console.log(`Launching ${app.name}...`);
  };

  return (
    <div className="quick-launch">
      <div className="quick-launch-header">
        <h3 className="quick-launch-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
          Quick Launch
        </h3>
        <span className="quick-launch-hint">Click to launch applications</span>
      </div>
      <div className="quick-launch-grid">
        {defaultApps.map((app) => (
          <button
            key={app.id}
            className={`quick-app ${hoveredApp === app.id ? 'hovered' : ''}`}
            onClick={() => handleLaunch(app)}
            onMouseEnter={() => setHoveredApp(app.id)}
            onMouseLeave={() => setHoveredApp(null)}
            style={{ '--app-color': app.color } as React.CSSProperties}
          >
            <div className="quick-app-icon">
              {app.icon}
            </div>
            <div className="quick-app-info">
              <span className="quick-app-name">{app.name}</span>
              <span className="quick-app-desc">{app.description}</span>
            </div>
            {app.shortcut && (
              <span className="quick-app-shortcut">{app.shortcut}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickLaunch;
