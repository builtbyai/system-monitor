
import React, { useState } from 'react';
import './StorageSection.css';

interface Drive {
  letter: string;
  label: string;
  total: number;
  free: number;
  used: number;
  usedPct: number;
  type: string;
  health: string;
  model: string;
  fileSystem: string;
}

interface StorageSectionProps {
  drives: Drive[];
}

const StorageSection: React.FC<StorageSectionProps> = ({ drives }) => {
  const [selectedDrive, setSelectedDrive] = useState<Drive | null>(null);
  const [sortBy, setSortBy] = useState<'letter' | 'usage' | 'size'>('letter');

  const sortedDrives = [...drives].sort((a, b) => {
    switch (sortBy) {
      case 'usage':
        return b.usedPct - a.usedPct;
      case 'size':
        return b.total - a.total;
      default:
        return a.letter.localeCompare(b.letter);
    }
  });

  const totalStorage = drives.reduce((acc, d) => acc + d.total, 0);
  const totalUsed = drives.reduce((acc, d) => acc + d.used, 0);
  const totalFree = drives.reduce((acc, d) => acc + d.free, 0);

  const getStatusColor = (usedPct: number) => {
    if (usedPct >= 90) return 'critical';
    if (usedPct >= 75) return 'warning';
    return 'healthy';
  };

  const getTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'ssd':
      case 'nvme':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M6 8h4M6 12h8M6 16h6" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v4M12 18v4" />
          </svg>
        );
    }
  };

  return (
    <div className="storage-section">
      <div className="storage-header">
        <h2 className="section-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <ellipse cx="12" cy="5" rx="9" ry="3" />
            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          </svg>
          Storage Overview
        </h2>
        <div className="storage-controls">
          <span className="sort-label">Sort by:</span>
          <select 
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'letter' | 'usage' | 'size')}
          >
            <option value="letter">Drive Letter</option>
            <option value="usage">Usage %</option>
            <option value="size">Total Size</option>
          </select>
        </div>
      </div>

      <div className="storage-summary">
        <div className="summary-item">
          <span className="summary-label">Total Capacity</span>
          <span className="summary-value">{(totalStorage / 1024).toFixed(2)} TB</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Used Space</span>
          <span className="summary-value used">{(totalUsed / 1024).toFixed(2)} TB</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Free Space</span>
          <span className="summary-value free">{(totalFree / 1024).toFixed(2)} TB</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Drives</span>
          <span className="summary-value">{drives.length}</span>
        </div>
      </div>

      <div className="drives-grid">
        {sortedDrives.map((drive) => (
          <div 
            key={drive.letter}
            className={`drive-card ${getStatusColor(drive.usedPct)} ${selectedDrive?.letter === drive.letter ? 'selected' : ''}`}
            onClick={() => setSelectedDrive(selectedDrive?.letter === drive.letter ? null : drive)}
          >
            <div className="drive-header">
              <div className="drive-icon">
                {getTypeIcon(drive.type)}
              </div>
              <div className="drive-title">
                <span className="drive-letter">{drive.letter}:</span>
                <span className="drive-label">{drive.label}</span>
              </div>
              <div className={`health-indicator ${drive.health.toLowerCase()}`}>
                <span className="health-dot"></span>
                {drive.health}
              </div>
            </div>

            <div className="drive-bar-container">
              <div 
                className={`drive-bar-fill ${getStatusColor(drive.usedPct)}`}
                style={{ width: `${drive.usedPct}%` }}
              ></div>
            </div>

            <div className="drive-stats">
              <div className="stat-group">
                <span className="stat-value">{drive.free.toFixed(1)} GB</span>
                <span className="stat-label">Free</span>
              </div>
              <div className="stat-group center">
                <span className="stat-value large">{drive.usedPct.toFixed(1)}%</span>
                <span className="stat-label">Used</span>
              </div>
              <div className="stat-group right">
                <span className="stat-value">{drive.total.toFixed(1)} GB</span>
                <span className="stat-label">Total</span>
              </div>
            </div>

            {selectedDrive?.letter === drive.letter && (
              <div className="drive-details">
                <div className="detail-row">
                  <span className="detail-label">Model</span>
                  <span className="detail-value">{drive.model}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Type</span>
                  <span className="detail-value">{drive.type}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">File System</span>
                  <span className="detail-value">{drive.fileSystem}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StorageSection;
