
import React from 'react';
import './Header.css';
import { SystemData } from '../App';

interface HeaderProps {
  data: SystemData;
}

const Header: React.FC<HeaderProps> = ({ data }) => {
  const uptimeStr = `${data.uptime.days}d ${data.uptime.hours}h ${data.uptime.minutes}m`;

  return (
    <header className="header">
      <div className="header-left">
        <div className="header-info">
          <h1 className="hostname">{data.computerName}</h1>
          <span className="subtitle">System Diagnostics Dashboard</span>
        </div>
      </div>

      <div className="header-center">
        <div className="quick-stats">
          <div className="quick-stat-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="4" y="4" width="16" height="16" rx="2" />
              <rect x="9" y="9" width="6" height="6" />
            </svg>
            <div className="quick-stat-info">
              <span className="quick-stat-value">{data.cpuLoad}%</span>
              <span className="quick-stat-label">CPU</span>
            </div>
          </div>
          <div className="quick-stat-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="6" width="20" height="12" rx="2" />
              <path d="M6 6v-2M10 6v-2M14 6v-2M18 6v-2" />
            </svg>
            <div className="quick-stat-info">
              <span className="quick-stat-value">{((data.usedRAM / data.totalRAM) * 100).toFixed(0)}%</span>
              <span className="quick-stat-label">RAM</span>
            </div>
          </div>
          <div className="quick-stat-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z" />
            </svg>
            <div className="quick-stat-info">
              <span className="quick-stat-value">{data.cpuTemp}°C</span>
              <span className="quick-stat-label">Temp</span>
            </div>
          </div>
        </div>
      </div>

      <div className="header-right">
        <div className="header-stat">
          <span className="stat-label">Uptime</span>
          <span className="stat-value uptime">{uptimeStr}</span>
        </div>
        <div className="header-divider"></div>
        <div className="status-indicator">
          <span className="status-dot"></span>
          <span>Online</span>
        </div>
        <div className="header-time">
          <span className="time-value">{new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
          <span className="date-value">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
