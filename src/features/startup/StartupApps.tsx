
import React, { useState } from 'react';
import './StartupApps.css';

interface StartupApp {
  name: string;
  command: string;
  enabled: boolean;
  impact: string;
}

interface StartupAppsProps {
  apps: StartupApp[];
}

const StartupApps: React.FC<StartupAppsProps> = ({ apps }) => {
  const [appStates, setAppStates] = useState<Record<string, boolean>>(
    apps.reduce((acc, app) => ({ ...acc, [app.name]: app.enabled }), {})
  );

  const toggleApp = (name: string) => {
    setAppStates(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const enabledCount = Object.values(appStates).filter(Boolean).length;
  const disabledCount = Object.values(appStates).filter(v => !v).length;

  const getImpactColor = (impact: string) => {
    switch (impact.toLowerCase()) {
      case 'high': return 'var(--accent-red)';
      case 'medium': return 'var(--accent-yellow)';
      default: return 'var(--accent-green)';
    }
  };

  return (
    <div className="card startup-card">
      <h2 className="card-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <polygon points="10,8 16,12 10,16" />
        </svg>
        Startup Applications
      </h2>

      <div className="startup-stats">
        <div className="startup-stat enabled">
          <span className="stat-count">{enabledCount}</span>
          <span className="stat-text">Enabled</span>
        </div>
        <div className="startup-stat disabled">
          <span className="stat-count">{disabledCount}</span>
          <span className="stat-text">Disabled</span>
        </div>
      </div>

      <div className="apps-list">
        {apps.map((app) => (
          <div key={app.name} className={`app-item ${appStates[app.name] ? 'enabled' : 'disabled'}`}>
            <div className="app-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18M9 21V9" />
              </svg>
            </div>
            <div className="app-info">
              <div className="app-header">
                <span className="app-name">{app.name}</span>
                <span 
                  className="app-impact" 
                  style={{ color: getImpactColor(app.impact), borderColor: getImpactColor(app.impact) }}
                >
                  {app.impact} impact
                </span>
              </div>
              <span className="app-command" title={app.command}>
                {app.command.length > 35 ? app.command.slice(0, 35) + '...' : app.command}
              </span>
            </div>
            <button 
              className={`toggle-btn ${appStates[app.name] ? 'on' : 'off'}`}
              onClick={() => toggleApp(app.name)}
            >
              <span className="toggle-slider"></span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StartupApps;
