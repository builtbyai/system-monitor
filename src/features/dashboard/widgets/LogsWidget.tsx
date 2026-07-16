
import React from 'react';
import './Widgets.css';

interface Log {
  type: 'info' | 'warning' | 'error';
  timestamp: string;
  message: string;
}

interface Props {
  logs: Log[];
}

const LogsWidget: React.FC<Props> = ({ logs }) => {
  return (
    <div className="widget-logs">
      <div className="logs-list">
        {logs.map((log, idx) => (
          <div key={idx} className={`log-item ${log.type}`}>
            <div className={`log-icon ${log.type}`}>
              {log.type === 'info' && <span>ℹ</span>}
              {log.type === 'warning' && <span>⚠</span>}
              {log.type === 'error' && <span>✕</span>}
            </div>
            <div className="log-content">
              <span className="log-message">{log.message}</span>
              <span className="log-time">{log.timestamp.split(' ')[1]}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogsWidget;
