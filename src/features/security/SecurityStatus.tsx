
import React from 'react';
import './SecurityStatus.css';

interface SecurityItem {
  name: string;
  status: 'good' | 'warning' | 'critical';
  description: string;
  action?: string;
}

const securityItems: SecurityItem[] = [
  { name: 'Windows Defender', status: 'good', description: 'Real-time protection is enabled and up to date' },
  { name: 'Firewall', status: 'good', description: 'All firewall profiles are enabled (Domain, Private, Public)' },
  { name: 'Windows Update', status: 'good', description: 'System is up to date, last checked 2 hours ago' },
  { name: 'Account Protection', status: 'good', description: 'Windows Hello is configured for secure sign-in' },
  { name: 'Device Security', status: 'warning', description: 'Secure boot is enabled, TPM 2.0 active', action: 'Review settings' },
  { name: 'App & Browser Control', status: 'good', description: 'SmartScreen is protecting your device' },
  { name: 'Network Protection', status: 'good', description: 'Network firewall rules are properly configured' },
  { name: 'Ransomware Protection', status: 'warning', description: 'Controlled folder access is disabled', action: 'Enable now' },
];

const SecurityStatus: React.FC = () => {
  const goodCount = securityItems.filter(i => i.status === 'good').length;
  const warningCount = securityItems.filter(i => i.status === 'warning').length;
  const criticalCount = securityItems.filter(i => i.status === 'critical').length;
  const overallScore = Math.round((goodCount / securityItems.length) * 100);

  return (
    <div className="security-status">
      <div className="security-header">
        <h2 className="security-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          Security Center
        </h2>
      </div>

      <div className="security-overview">
        <div className="security-score">
          <svg viewBox="0 0 120 120" className="score-ring">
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
              stroke="url(#securityGradient)"
              strokeWidth="10"
              strokeDasharray="314"
              strokeDashoffset={314 - (314 * overallScore / 100)}
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
            />
            <defs>
              <linearGradient id="securityGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--accent-green)" />
                <stop offset="100%" stopColor="var(--accent-cyan)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="score-content">
            <span className="score-value">{overallScore}%</span>
            <span className="score-label">Security Score</span>
          </div>
        </div>

        <div className="security-summary">
          <div className="summary-item good">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <div className="summary-info">
              <span className="summary-count">{goodCount}</span>
              <span className="summary-label">Protected</span>
            </div>
          </div>
          <div className="summary-item warning">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <div className="summary-info">
              <span className="summary-count">{warningCount}</span>
              <span className="summary-label">Warnings</span>
            </div>
          </div>
          <div className="summary-item critical">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
            <div className="summary-info">
              <span className="summary-count">{criticalCount}</span>
              <span className="summary-label">Critical</span>
            </div>
          </div>
        </div>
      </div>

      <div className="security-items">
        <h3 className="items-title">Protection Areas</h3>
        {securityItems.map((item, index) => (
          <div key={index} className={`security-item ${item.status}`}>
            <div className="item-status">
              {item.status === 'good' && (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              )}
              {item.status === 'warning' && (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              )}
              {item.status === 'critical' && (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="15" y1="9" x2="9" y2="15" />
                  <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
              )}
            </div>
            <div className="item-info">
              <span className="item-name">{item.name}</span>
              <span className="item-desc">{item.description}</span>
            </div>
            {item.action && (
              <button className="item-action">{item.action}</button>
            )}
          </div>
        ))}
      </div>

      <div className="security-recommendations">
        <h3 className="recommendations-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          Recommendations
        </h3>
        <div className="recommendation-list">
          <div className="recommendation">
            <span className="rec-bullet">1</span>
            <span>Enable Controlled Folder Access to protect against ransomware</span>
          </div>
          <div className="recommendation">
            <span className="rec-bullet">2</span>
            <span>Consider enabling BitLocker drive encryption</span>
          </div>
          <div className="recommendation">
            <span className="rec-bullet">3</span>
            <span>Run a full system scan weekly</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityStatus;
