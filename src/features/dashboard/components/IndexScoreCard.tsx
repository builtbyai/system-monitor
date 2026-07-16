
import React from 'react';
import './IndexScoreCard.css';

const metrics = [
  { label: 'Search Index Coverage', value: 88, delta: '+4.1%' },
  { label: 'Incident Response', value: 73, delta: '-1.4%' },
  { label: 'Patch Compliance', value: 92, delta: '+0.9%' },
  { label: 'Audit Integrity', value: 81, delta: '+2.4%' },
];

export function IndexScoreCard() {
  return (
    <section className="index-score-card">
      <h3>Index & Compliance Scores</h3>
      <p>Weighted scoring across data sources, automation, and compliance.</p>
      <div className="index-grid">
        {metrics.map((metric) => (
          <div key={metric.label} className="index-item">
            <div className="index-header">
              <span>{metric.label}</span>
              <span className="index-delta">{metric.delta}</span>
            </div>
            <div className="index-value">{metric.value}</div>
            <div className="index-bar">
              <div className="index-fill" style={{ width: `${metric.value}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
