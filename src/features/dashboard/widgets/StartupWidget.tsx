
import React, { useState } from 'react';
import './Widgets.css';

interface App {
  name: string;
  enabled: boolean;
  impact: string;
}

interface Props {
  apps: App[];
}

const StartupWidget: React.FC<Props> = ({ apps }) => {
  const [states, setStates] = useState<Record<string, boolean>>(
    apps.reduce((acc, app) => ({ ...acc, [app.name]: app.enabled }), {})
  );

  const toggle = (name: string) => {
    setStates(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const getImpactColor = (impact: string) => {
    switch (impact.toLowerCase()) {
      case 'high': return 'var(--accent-red)';
      case 'medium': return 'var(--accent-yellow)';
      default: return 'var(--accent-green)';
    }
  };

  return (
    <div className="widget-startup">
      <div className="startup-list">
        {apps.map(app => (
          <div key={app.name} className={`startup-item ${states[app.name] ? 'enabled' : 'disabled'}`}>
            <div className="startup-info">
              <span className="startup-name">{app.name}</span>
              <span className="startup-impact" style={{ color: getImpactColor(app.impact) }}>
                {app.impact}
              </span>
            </div>
            <button 
              className={`toggle-btn ${states[app.name] ? 'on' : 'off'}`}
              onClick={() => toggle(app.name)}
            >
              <span className="toggle-slider"></span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StartupWidget;
