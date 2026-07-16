
import React from 'react';
import './Widgets.css';

const apps = [
  { name: 'Explorer', icon: '📁', color: '#f59e0b' },
  { name: 'Terminal', icon: '💻', color: '#8b5cf6' },
  { name: 'Settings', icon: '⚙️', color: '#3b82f6' },
  { name: 'Task Manager', icon: '📊', color: '#10b981' },
  { name: 'Disk Manager', icon: '💾', color: '#00d4ff' },
  { name: 'Control Panel', icon: '🎛️', color: '#ef4444' },
  { name: 'Device Manager', icon: '🔧', color: '#f97316' },
  { name: 'PowerShell', icon: '⚡', color: '#2563eb' },
];

const QuickLaunchWidget: React.FC = () => {
  return (
    <div className="widget-quicklaunch">
      {apps.map(app => (
        <button key={app.name} className="quick-app" style={{ '--app-color': app.color } as any}>
          <span className="quick-icon">{app.icon}</span>
          <span className="quick-name">{app.name}</span>
        </button>
      ))}
    </div>
  );
};

export default QuickLaunchWidget;
