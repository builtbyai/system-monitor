
import React, { useState, useEffect } from 'react';
import './Widgets.css';

interface Network {
  name: string;
  ip: string;
  speed: number;
}

interface Props {
  networks: Network[];
}

const NetworkWidget: React.FC<Props> = ({ networks }) => {
  const [download, setDownload] = useState(0);
  const [upload, setUpload] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDownload(prev => Math.max(1, Math.min(100, prev + (Math.random() - 0.5) * 20)));
      setUpload(prev => Math.max(0.5, Math.min(50, prev + (Math.random() - 0.5) * 10)));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="widget-network">
      <div className="network-speeds">
        <div className="speed-item download">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
          </svg>
          <div>
            <span className="speed-value">{download.toFixed(1)} MB/s</span>
            <span className="speed-label">Download</span>
          </div>
        </div>
        <div className="speed-item upload">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
          </svg>
          <div>
            <span className="speed-value">{upload.toFixed(1)} MB/s</span>
            <span className="speed-label">Upload</span>
          </div>
        </div>
      </div>
      <div className="network-adapters">
        {networks.map((net, idx) => (
          <div key={idx} className="adapter">
            <span className="adapter-name">{net.name}</span>
            <span className="adapter-ip">{net.ip}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NetworkWidget;
