
import React, { useState } from 'react';
import './AutomationPanel.css';

const automations = [
  { id: 'optimize', label: 'Optimize Storage', description: 'Trim SSD & cleanup temp files.', active: true },
  { id: 'backup', label: 'Nightly Backup', description: 'Incremental backup at 02:00 AM.', active: false },
  { id: 'updates', label: 'Patch Watch', description: 'Notify on new critical patches.', active: true },
  { id: 'alerts', label: 'Threat Alerts', description: 'Push alerts to mobile device.', active: true },
];

const actions = [
  { label: 'Run Disk Cleanup', status: 'Queued' },
  { label: 'Driver Updates', status: 'Available' },
  { label: 'Generate Audit', status: 'Ready' },
];

export function AutomationPanel() {
  const [toggles, setToggles] = useState(automations);

  const toggle = (id: string) => {
    setToggles((prev) =>
      prev.map((item) => (item.id === id ? { ...item, active: !item.active } : item))
    );
  };

  return (
    <section className="automation-panel">
      <h3>Automation & Quick Actions</h3>
      <p>Orchestrate maintenance jobs and one-click operations.</p>
      <div className="automation-grid">
        {toggles.map((item) => (
          <div key={item.id} className="automation-card">
            <div>
              <div className="automation-title">{item.label}</div>
              <div className="automation-desc">{item.description}</div>
            </div>
            <button
              type="button"
              className={`automation-toggle ${item.active ? 'active' : ''}`}
              onClick={() => toggle(item.id)}
            >
              <span />
            </button>
          </div>
        ))}
      </div>
      <div className="automation-actions">
        {actions.map((action) => (
          <div key={action.label} className="automation-action">
            <span>{action.label}</span>
            <span className="automation-status">{action.status}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
