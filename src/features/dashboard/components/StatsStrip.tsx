
import React from 'react';
import './StatsStrip.css';

const stats = [
  { label: 'System Health', value: '96%', trend: '+2.1%' },
  { label: 'CPU Load', value: '47%', trend: '-4.4%' },
  { label: 'Memory Pressure', value: '54%', trend: '+1.8%' },
  { label: 'Network Activity', value: '312 Mbps', trend: '+5.2%' },
];

export function StatsStrip() {
  return (
    <section className="stats-strip">
      {stats.map((stat) => (
        <div key={stat.label} className="stats-card">
          <div className="stats-label">{stat.label}</div>
          <div className="stats-value">{stat.value}</div>
          <div className="stats-trend">{stat.trend} 24h</div>
        </div>
      ))}
    </section>
  );
}
