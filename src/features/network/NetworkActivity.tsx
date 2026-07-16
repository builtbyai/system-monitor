
import React, { useState, useEffect, useRef } from 'react';
import './NetworkActivity.css';

interface Network {
  name: string;
  ip: string;
  speed: number;
  mac: string;
}

interface NetworkActivityProps {
  networks: Network[];
}

const NetworkActivity: React.FC<NetworkActivityProps> = ({ networks }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [downloadHistory, setDownloadHistory] = useState<number[]>([]);
  const [uploadHistory, setUploadHistory] = useState<number[]>([]);
  const [currentDownload, setCurrentDownload] = useState(0);
  const [currentUpload, setCurrentUpload] = useState(0);

  useEffect(() => {
    const initialDownload = Array.from({ length: 50 }, () => Math.random() * 30 + 5);
    const initialUpload = Array.from({ length: 50 }, () => Math.random() * 15 + 2);
    setDownloadHistory(initialDownload);
    setUploadHistory(initialUpload);
    setCurrentDownload(initialDownload[initialDownload.length - 1]);
    setCurrentUpload(initialUpload[initialUpload.length - 1]);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setDownloadHistory(prev => {
        const newVal = Math.max(1, Math.min(100, prev[prev.length - 1] + (Math.random() - 0.5) * 20));
        setCurrentDownload(newVal);
        return [...prev.slice(-49), newVal];
      });
      setUploadHistory(prev => {
        const newVal = Math.max(0.5, Math.min(50, prev[prev.length - 1] + (Math.random() - 0.5) * 10));
        setCurrentUpload(newVal);
        return [...prev.slice(-49), newVal];
      });
    }, 800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || downloadHistory.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const padding = 5;

    ctx.clearRect(0, 0, width, height);

    const maxVal = Math.max(...downloadHistory, ...uploadHistory, 50);
    const stepX = (width - padding * 2) / (downloadHistory.length - 1);

    const dlGrad = ctx.createLinearGradient(0, 0, 0, height);
    dlGrad.addColorStop(0, 'rgba(0, 212, 255, 0.3)');
    dlGrad.addColorStop(1, 'rgba(0, 212, 255, 0.02)');

    ctx.beginPath();
    ctx.moveTo(padding, height - padding);
    downloadHistory.forEach((val, i) => {
      const x = padding + i * stepX;
      const y = height - padding - (val / maxVal) * (height - padding * 2);
      ctx.lineTo(x, y);
    });
    ctx.lineTo(width - padding, height - padding);
    ctx.closePath();
    ctx.fillStyle = dlGrad;
    ctx.fill();

    ctx.beginPath();
    downloadHistory.forEach((val, i) => {
      const x = padding + i * stepX;
      const y = height - padding - (val / maxVal) * (height - padding * 2);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#00d4ff';
    ctx.lineWidth = 2;
    ctx.stroke();

    const ulGrad = ctx.createLinearGradient(0, 0, 0, height);
    ulGrad.addColorStop(0, 'rgba(139, 92, 246, 0.25)');
    ulGrad.addColorStop(1, 'rgba(139, 92, 246, 0.02)');

    ctx.beginPath();
    ctx.moveTo(padding, height - padding);
    uploadHistory.forEach((val, i) => {
      const x = padding + i * stepX;
      const y = height - padding - (val / maxVal) * (height - padding * 2);
      ctx.lineTo(x, y);
    });
    ctx.lineTo(width - padding, height - padding);
    ctx.closePath();
    ctx.fillStyle = ulGrad;
    ctx.fill();

    ctx.beginPath();
    uploadHistory.forEach((val, i) => {
      const x = padding + i * stepX;
      const y = height - padding - (val / maxVal) * (height - padding * 2);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#8b5cf6';
    ctx.lineWidth = 2;
    ctx.stroke();
  }, [downloadHistory, uploadHistory]);

  return (
    <div className="card network-card">
      <h2 className="card-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>
        Network Activity
        <span className="activity-badge active">
          <span className="badge-pulse"></span>
          Active
        </span>
      </h2>

      <div className="network-speeds">
        <div className="speed-item download">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
          </svg>
          <div className="speed-info">
            <span className="speed-label">Download</span>
            <span className="speed-value">{currentDownload.toFixed(1)} MB/s</span>
          </div>
        </div>
        <div className="speed-item upload">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
          </svg>
          <div className="speed-info">
            <span className="speed-label">Upload</span>
            <span className="speed-value">{currentUpload.toFixed(1)} MB/s</span>
          </div>
        </div>
      </div>

      <canvas ref={canvasRef} width={350} height={100} className="network-canvas"></canvas>

      <div className="adapters-list">
        <span className="adapters-title">Active Adapters</span>
        {networks.map((net, idx) => (
          <div key={idx} className="adapter-item">
            <div className="adapter-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="7" width="20" height="10" rx="2" />
                <path d="M6 7V4M18 7V4" />
              </svg>
            </div>
            <div className="adapter-info">
              <span className="adapter-name">{net.name}</span>
              <span className="adapter-ip">{net.ip}</span>
            </div>
            <span className="adapter-speed">{net.speed} Gbps</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NetworkActivity;
