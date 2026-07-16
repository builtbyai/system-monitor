
import React from 'react';
import './Widgets.css';
import { SystemData } from '../../../App';

interface Props {
  data: SystemData;
}

const SystemOverviewWidget: React.FC<Props> = ({ data }) => {
  const ramPct = ((data.usedRAM / data.totalRAM) * 100).toFixed(1);

  return (
    <div className="widget-system">
      <div className="system-stat">
        <div className="stat-header">
          <span className="stat-label">CPU</span>
          <span className="stat-value">{data.cpuLoad}%</span>
        </div>
        <div className="stat-bar">
          <div className="stat-bar-fill cpu" style={{ width: `${data.cpuLoad}%` }}></div>
        </div>
        <span className="stat-detail">{data.processor}</span>
      </div>
      
      <div className="system-stat">
        <div className="stat-header">
          <span className="stat-label">Memory</span>
          <span className="stat-value">{ramPct}%</span>
        </div>
        <div className="stat-bar">
          <div className="stat-bar-fill ram" style={{ width: `${ramPct}%` }}></div>
        </div>
        <span className="stat-detail">{data.usedRAM.toFixed(1)} / {data.totalRAM} GB</span>
      </div>

      <div className="system-stat">
        <div className="stat-header">
          <span className="stat-label">GPU</span>
          <span className="stat-value">{data.gpus[0]?.usage || 0}%</span>
        </div>
        <div className="stat-bar">
          <div className="stat-bar-fill gpu" style={{ width: `${data.gpus[0]?.usage || 0}%` }}></div>
        </div>
        <span className="stat-detail">{data.gpus[0]?.name || 'N/A'}</span>
      </div>

      <div className="system-info-row">
        <div className="info-item">
          <span className="info-label">Temp</span>
          <span className="info-value temp">{data.cpuTemp}°C</span>
        </div>
        <div className="info-item">
          <span className="info-label">Uptime</span>
          <span className="info-value">{data.uptime.days}d {data.uptime.hours}h</span>
        </div>
      </div>
    </div>
  );
};

export default SystemOverviewWidget;
