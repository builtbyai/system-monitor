
import React from 'react';
import './LineChartCard.css';
import { timeline } from '../data';

const width = 520;
const height = 190;
const padding = 20;

const buildPath = (values: number[]) => {
  const max = 100;
  const min = 0;
  const step = (width - padding * 2) / (values.length - 1);
  return values
    .map((value, index) => {
      const x = padding + step * index;
      const y = height - padding - ((value - min) / (max - min)) * (height - padding * 2);
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');
};

export function LineChartCard() {
  const cpu = buildPath(timeline.map((point) => point.cpu));
  const memory = buildPath(timeline.map((point) => point.memory));
  const network = buildPath(timeline.map((point) => point.network));

  return (
    <section className="chart-card">
      <h3>Performance Timeline (24h)</h3>
      <p>CPU, Memory, and Network activity heatline with trend aggregation.</p>
      <svg viewBox={`0 0 ${width} ${height}`} className="chart-svg">
        <defs>
          <linearGradient id="cpuGrad" x1="0" x2="1">
            <stop offset="0%" stopColor="#58a6ff" />
            <stop offset="100%" stopColor="#7ee7ff" />
          </linearGradient>
        </defs>
        <path d={cpu} fill="none" stroke="url(#cpuGrad)" strokeWidth="3" />
        <path d={memory} fill="none" stroke="#9f7aea" strokeWidth="2" strokeDasharray="4 6" />
        <path d={network} fill="none" stroke="#3fb950" strokeWidth="2" />
        {timeline.map((point, index) => {
          const x = padding + ((width - padding * 2) / (timeline.length - 1)) * index;
          return (
            <text key={point.time} x={x} y={height - 6} className="chart-label">
              {point.time}
            </text>
          );
        })}
      </svg>
      <div className="chart-legend">
        <span className="legend cpu">CPU Load</span>
        <span className="legend memory">Memory</span>
        <span className="legend network">Network</span>
      </div>
    </section>
  );
}
