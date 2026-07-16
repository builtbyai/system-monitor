
import React from 'react';
import './Sidebar.css';

const navItems = [
  { label: 'Overview', icon: '📊', badge: 'Live' },
  { label: 'Storage', icon: '💾' },
  { label: 'Security', icon: '🛡️', badge: '2' },
  { label: 'Network', icon: '🌐' },
  { label: 'Services', icon: '⚙️' },
  { label: 'Automations', icon: '✨' },
  { label: 'Reports', icon: '📁' },
];

const quickStats = [
  { label: 'Threat Shield', value: '84%', tone: 'good' },
  { label: 'Backup Sync', value: 'Warning', tone: 'warn' },
  { label: 'Disk Health', value: '3/8', tone: 'alert' },
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__logo">🛰️</div>
        <div>
          <div className="sidebar__title">Aegis Ops</div>
          <div className="sidebar__subtitle">Control Center</div>
        </div>
      </div>

      <div className="sidebar__section">
        <div className="sidebar__section-title">Navigation</div>
        <nav className="sidebar__nav">
          {navItems.map((item) => (
            <button key={item.label} className="sidebar__nav-item" type="button">
              <span className="sidebar__icon">{item.icon}</span>
              <span>{item.label}</span>
              {item.badge && <span className="sidebar__badge">{item.badge}</span>}
            </button>
          ))}
        </nav>
      </div>

      <div className="sidebar__section">
        <div className="sidebar__section-title">System Pulse</div>
        <div className="sidebar__stats">
          {quickStats.map((stat) => (
            <div key={stat.label} className={`sidebar__stat ${stat.tone}`}>
              <div className="sidebar__stat-value">{stat.value}</div>
              <div className="sidebar__stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar__profile">
        <div className="sidebar__avatar">WS</div>
        <div>
          <div className="sidebar__profile-name">WORKSTATION-01</div>
          <div className="sidebar__profile-role">System Owner</div>
        </div>
      </div>
    </aside>
  );
}
