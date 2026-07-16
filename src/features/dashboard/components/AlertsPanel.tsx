
import React from 'react';
import './AlertsPanel.css';
import { alerts } from '../data';

export function AlertsPanel() {
  return (
    <section className="alerts-panel">
      <h3>Logs & Alerts</h3>
      <p>Latest telemetry signals with prioritization.</p>
      <div className="alerts-list">
        {alerts.map((alert, index) => (
          <div key={`${alert.time}-${index}`} className={`alert-item ${alert.level}`}>
            <div>
              <div className="alert-level">{alert.level.toUpperCase()}</div>
              <div className="alert-message">{alert.message}</div>
            </div>
            <span className="alert-time">{alert.time}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
