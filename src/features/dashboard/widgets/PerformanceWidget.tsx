
import React, { useState, useEffect, useRef } from 'react';
import './Widgets.css';
import { SystemData } from '../../../App';

interface Props {
  data: SystemData;
}

const PerformanceWidget: React.FC<Props> = ({ data }) => {
  const [cpuHistory, setCpuHistory] = useState<number[]>([]);
  const [ramHistory, setRamHistory] = useState<number[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const initial = Array.from({ length: 60 }, () => Math.random() * 40 + 15);
    setCpuHistory(initial);
    setRamHistory(Array.from({ length: 60 }, () => Math.random() * 15 + 28));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuHistory(prev => {
        const newVal = Math.max(5, Math.min(95, prev[prev.length - 1] + (Math.random() - 0.5) * 20));
        return [...prev.slice(-59), newVal];
      });
      setRamHistory(prev => {
        const newVal = Math.max(20, Math.min(60, prev[prev.length - 1] + (Math.random() - 0.5) * 5));
        return [...prev.slice(-59), newVal];
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || cpuHistory.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    // Draw CPU
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, 'rgba(0, 212, 255, 0.3)');
    gradient.addColorStop(1, 'rgba(0, 212, 255, 0.02)');

    ctx.beginPath();
    ctx.moveTo(0, height);
    const stepX = width / (cpuHistory.length - 1);
    cpuHistory.forEach((val, i) => {
      ctx.lineTo(i * stepX, height - (val / 100) * height);
    });
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.beginPath();
    cpuHistory.forEach((val, i) => {
      if (i === 0) ctx.moveTo(i * stepX, height - (val / 100) * height);
      else ctx.lineTo(i * stepX, height - (val / 100) * height);
    });
    ctx.strokeStyle = '#00d4ff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw RAM
    const ramGrad = ctx.createLinearGradient(0, 0, 0, height);
    ramGrad.addColorStop(0, 'rgba(139, 92, 246, 0.25)');
    ramGrad.addColorStop(1, 'rgba(139, 92, 246, 0.02)');

    ctx.beginPath();
    ctx.moveTo(0, height);
    ramHistory.forEach((val, i) => {
      ctx.lineTo(i * stepX, height - (val / 100) * height);
    });
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = ramGrad;
    ctx.fill();

    ctx.beginPath();
    ramHistory.forEach((val, i) => {
      if (i === 0) ctx.moveTo(i * stepX, height - (val / 100) * height);
      else ctx.lineTo(i * stepX, height - (val / 100) * height);
    });
    ctx.strokeStyle = '#8b5cf6';
    ctx.lineWidth = 2;
    ctx.stroke();
  }, [cpuHistory, ramHistory]);

  return (
    <div className="widget-performance">
      <div className="perf-header">
        <div className="perf-stat">
          <span className="perf-label">CPU</span>
          <span className="perf-value cpu">{cpuHistory[cpuHistory.length - 1]?.toFixed(1) || 0}%</span>
        </div>
        <div className="perf-stat">
          <span className="perf-label">RAM</span>
          <span className="perf-value ram">{ramHistory[ramHistory.length - 1]?.toFixed(1) || 0}%</span>
        </div>
        <div className="perf-stat">
          <span className="perf-label">Temp</span>
          <span className="perf-value temp">{data.cpuTemp}°C</span>
        </div>
      </div>
      <canvas ref={canvasRef} width={600} height={180} className="perf-canvas"></canvas>
      <div className="perf-legend">
        <span className="legend-item cpu"><span className="legend-dot"></span> CPU Usage</span>
        <span className="legend-item ram"><span className="legend-dot"></span> Memory Usage</span>
      </div>
    </div>
  );
};

export default PerformanceWidget;
