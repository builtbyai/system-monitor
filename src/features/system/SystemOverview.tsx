
import React from 'react';
import './SystemOverview.css';
import { SystemData } from '../../App';

interface SystemOverviewProps {
  data: SystemData;
}

const SystemOverview: React.FC<SystemOverviewProps> = ({ data }) => {
  const ramPct = ((data.usedRAM / data.totalRAM) * 100).toFixed(1);
  const ramFree = (data.totalRAM - data.usedRAM).toFixed(1);

  return (
    <div className="system-overview">
      <div className="card overview-card">
        <h2 className="card-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2v-4M9 21H5a2 2 0 01-2-2v-4m0-6v6m18-6v6" />
          </svg>
          Hardware Overview
        </h2>
        
        <div className="hw-section">
          <div className="hw-label">CPU</div>
          <div className="hw-value">{data.processor}</div>
          <div className="hw-bar-container">
            <div 
              className="hw-bar-fill cpu-bar" 
              style={{ width: `${data.cpuLoad}%` }}
            ></div>
          </div>
          <div className="hw-stats">
            <span>{data.cpuLoad}% Load</span>
            <span className="health-badge healthy">
              <span className="badge-dot"></span>
              Healthy
            </span>
          </div>
        </div>

        <div className="hw-section">
          <div className="hw-label">RAM</div>
          <div className="hw-value">{data.usedRAM} GB / {data.totalRAM} GB</div>
          <div className="hw-bar-container">
            <div 
              className="hw-bar-fill ram-bar" 
              style={{ width: `${ramPct}%` }}
            ></div>
          </div>
          <div className="hw-stats">
            <span>{ramPct}% Used</span>
            <span>{ramFree} GB Free</span>
          </div>
        </div>

        <div className="hw-section">
          <div className="hw-label">GPU</div>
          {data.gpus.map((gpu, idx) => (
            <div key={idx} className="gpu-item">
              <div className="hw-value">{gpu.name}</div>
              <div className="gpu-details">
                <span className="gpu-stat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="6" width="20" height="12" rx="2" />
                  </svg>
                  {gpu.vram} GB VRAM
                </span>
                <span className="gpu-stat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z" />
                  </svg>
                  {gpu.temp}°C
                </span>
                <span className="gpu-stat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                  {gpu.usage}% Usage
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card health-card">
        <h2 className="card-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
          System Health
        </h2>
        <div className="health-gauge">
          <svg viewBox="0 0 120 120" className="gauge-svg">
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="var(--border-color)"
              strokeWidth="10"
            />
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="url(#healthGradient)"
              strokeWidth="10"
              strokeDasharray="314"
              strokeDashoffset="31"
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
            />
            <defs>
              <linearGradient id="healthGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--accent-cyan)" />
                <stop offset="100%" stopColor="var(--accent-green)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="gauge-center">
            <span className="gauge-value">90%</span>
            <span className="gauge-label">Health Score</span>
          </div>
        </div>
        <div className="health-metrics">
          <div className="metric">
            <span className="metric-label">CPU Temp</span>
            <span className="metric-value">{data.cpuTemp}°C</span>
            <span className="metric-status good">Normal</span>
          </div>
          <div className="metric">
            <span className="metric-label">Disk Health</span>
            <span className="metric-value">6/7</span>
            <span className="metric-status warning">1 Warning</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemOverview;
