
import React from 'react';
import './ResourceBars.css';
import { clamp, formatPercent, pickAccent } from '../utils';

const resources = [
  { label: 'CPU', value: 47 },
  { label: 'Memory', value: 54 },
  { label: 'Disk I/O', value: 66 },
  { label: 'GPU', value: 39 },
  { label: 'Network', value: 28 },
];

export function ResourceBars() {
  return (
    <section className="resource-card">
      <h3>Resource Saturation</h3>
      <p>Live utilization by subsystem with adaptive alerts.</p>
      <div className="resource-list">
        {resources.map((resource) => (
          <div key={resource.label} className="resource-row">
            <div className="resource-label">
              <span>{resource.label}</span>
              <span>{formatPercent(resource.value)}</span>
            </div>
            <div className="resource-track">
              <div
                className="resource-fill"
                style={{
                  width: `${clamp(resource.value)}%`,
                  background: pickAccent(resource.value),
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
