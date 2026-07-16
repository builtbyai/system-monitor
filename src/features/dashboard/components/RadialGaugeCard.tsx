
import React from 'react';
import './RadialGaugeCard.css';

const gauges = [
  { label: 'System Uptime', value: 98, color: 'var(--accent)' },
  { label: 'Threat Shield', value: 84, color: 'var(--green)' },
  { label: 'IO Stability', value: 73, color: 'var(--yellow)' },
];

export function RadialGaugeCard() {
  return (
    <section className="gauge-card">
      <h3>Health Gauges</h3>
      <p>Realtime system reliability & resiliency indicators.</p>
      <div className="gauge-grid">
        {gauges.map((gauge) => {
          const dash = 2 * Math.PI * 36;
          const offset = dash - (dash * gauge.value) / 100;
          return (
            <div key={gauge.label} className="gauge-item">
              <svg viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="36" className="gauge-track" />
                <circle
                  cx="50"
                  cy="50"
                  r="36"
                  className="gauge-progress"
                  style={{
                    stroke: gauge.color,
                    strokeDasharray: `${dash}px`,
                    strokeDashoffset: `${offset}px`,
                  }}
                />
              </svg>
              <div className="gauge-value">{gauge.value}%</div>
              <div className="gauge-label">{gauge.label}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
