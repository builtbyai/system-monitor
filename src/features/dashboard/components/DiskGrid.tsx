
import React from 'react';
import './DiskGrid.css';
import { disks } from '../data';
import { formatGB, percent, pickAccent } from '../utils';

export function DiskGrid() {
  return (
    <section className="disk-section">
      <div className="disk-header">
        <h3>Storage Volumes</h3>
        <span className="disk-subtitle">Capacity, health, and usage analytics</span>
      </div>
      <div className="disk-grid">
        {disks.map((disk) => {
          const usage = percent(disk.usedGB, disk.totalGB);
          const accent = pickAccent(usage);
          return (
            <article key={disk.id} className={`disk-card ${disk.health.toLowerCase()}`}>
              <header>
                <div className="disk-title">
                  <span className="disk-letter">{disk.id}:</span>
                  <span>{disk.label}</span>
                </div>
                <span className="disk-health">{disk.health}</span>
              </header>
              <div className="disk-row">
                <span>Used</span>
                <span>{formatGB(disk.usedGB)} / {formatGB(disk.totalGB)}</span>
              </div>
              <div className="disk-row">
                <span>Type</span>
                <span>{disk.type}</span>
              </div>
              <div className="disk-bar">
                <div className="disk-fill" style={{ width: `${usage}%`, background: accent }} />
              </div>
              <div className="disk-usage">{usage}% Used</div>
              <div className="disk-model">{disk.model}</div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
