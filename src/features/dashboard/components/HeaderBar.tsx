
import React from 'react';
import './HeaderBar.css';
import { ThemeToggle } from '../../../components/ThemeToggle';

type HeaderBarProps = {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
};

export function HeaderBar({ theme, onToggleTheme }: HeaderBarProps) {
  return (
    <header className="header-bar">
      <div>
        <div className="header-title">System Diagnostics: WORKSTATION-01</div>
        <div className="header-subtitle">
          Unified observability for hardware, storage, and security posture.
        </div>
      </div>
      <div className="header-actions">
        <div className="header-meta">
          <div>Report Generated</div>
          <div className="header-date">2026-01-20 04:37:54</div>
          <div className="header-uptime">Uptime: 0d 1h 9m</div>
        </div>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  );
}
