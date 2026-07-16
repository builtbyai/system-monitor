
import React from 'react';
import './Widgets.css';

interface Drive {
  letter: string;
  label: string;
  total: number;
  free: number;
  usedPct: number;
  type: string;
  health: string;
}

interface Props {
  drives: Drive[];
}

const StorageWidget: React.FC<Props> = ({ drives }) => {
  const getStatusColor = (pct: number) => {
    if (pct >= 90) return 'critical';
    if (pct >= 75) return 'warning';
    return 'healthy';
  };

  return (
    <div className="widget-storage">
      <div className="storage-drives">
        {drives.slice(0, 6).map(drive => (
          <div key={drive.letter} className={`storage-drive ${getStatusColor(drive.usedPct)}`}>
            <div className="drive-info">
              <span className="drive-letter">{drive.letter}:</span>
              <span className="drive-label">{drive.label}</span>
            </div>
            <div className="drive-bar">
              <div 
                className={`drive-fill ${getStatusColor(drive.usedPct)}`}
                style={{ width: `${drive.usedPct}%` }}
              ></div>
            </div>
            <div className="drive-stats">
              <span>{drive.free.toFixed(0)} GB free</span>
              <span>{drive.usedPct.toFixed(1)}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StorageWidget;
