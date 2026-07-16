
import React, { useState, useEffect, useRef } from 'react';
import './PerformanceCharts.css';
import { SystemData } from '../../App';

interface PerformanceChartsProps {
  data: SystemData;
}

const PerformanceCharts: React.FC<PerformanceChartsProps> = ({ data }) => {
  const [cpuHistory, setCpuHistory] = useState<number[]>([]);
  const [ramHistory, setRamHistory] = useState<number[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ramCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const initialCpu = Array.from({ length: 60 }, () => Math.random() * 40 + 15);
    const initialRam = Array.from({ length: 60 }, () => Math.random() * 15 + 28);
    setCpuHistory(initialCpu);
    setRamHistory(initialRam);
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
    drawChart(canvasRef.current, cpuHistory, '#00d4ff', '#3b82f6');
  }, [cpuHistory]);

  useEffect(() => {
    drawChart(ramCanvasRef.current, ramHistory, '#8b5cf6', '#3b82f6');
  }, [ramHistory]);

  const drawChart = (
    canvas: HTMLCanvasElement | null, 
    dataPoints: number[], 
    colorStart: string, 
    colorEnd: string
  ) => {
    if (!canvas || dataPoints.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const padding = 10;

    ctx.clearRect(0, 0, width, height);

    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, `${colorStart}40`);
    gradient.addColorStop(1, `${colorStart}05`);

    ctx.beginPath();
    ctx.moveTo(padding, height - padding);

    const stepX = (width - padding * 2) / (dataPoints.length - 1);
    dataPoints.forEach((val, i) => {
      const x = padding + i * stepX;
      const y = height - padding - (val / 100) * (height - padding * 2);
      ctx.lineTo(x, y);
    });

    ctx.lineTo(width - padding, height - padding);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    const lineGradient = ctx.createLinearGradient(0, 0, width, 0);
    lineGradient.addColorStop(0, colorStart);
    lineGradient.addColorStop(1, colorEnd);

    ctx.beginPath();
    dataPoints.forEach((val, i) => {
      const x = padding + i * stepX;
      const y = height - padding - (val / 100) * (height - padding * 2);
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.strokeStyle = lineGradient;
    ctx.lineWidth = 2;
    ctx.stroke();

    if (dataPoints.length > 0) {
      const lastVal = dataPoints[dataPoints.length - 1];
      const lastX = width - padding;
      const lastY = height - padding - (lastVal / 100) * (height - padding * 2);
      
      ctx.beginPath();
      ctx.arc(lastX, lastY, 4, 0, Math.PI * 2);
      ctx.fillStyle = colorStart;
      ctx.fill();
      
      ctx.beginPath();
      ctx.arc(lastX, lastY, 8, 0, Math.PI * 2);
      ctx.fillStyle = `${colorStart}30`;
      ctx.fill();
    }
  };

  const currentCpu = cpuHistory[cpuHistory.length - 1]?.toFixed(1) || '0';
  const currentRam = ramHistory[ramHistory.length - 1]?.toFixed(1) || '0';

  return (
    <div className="performance-charts card">
      <h2 className="card-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" />
        </svg>
        Real-Time Performance
      </h2>
      
      <div className="charts-grid">
        <div className="chart-container">
          <div className="chart-header">
            <span className="chart-label">CPU Usage</span>
            <span className="chart-value cpu-value">{currentCpu}%</span>
          </div>
          <canvas 
            ref={canvasRef} 
            width={400} 
            height={120}
            className="performance-canvas"
          ></canvas>
          <div className="chart-timeline">
            <span>60s ago</span>
            <span>Now</span>
          </div>
        </div>

        <div className="chart-container">
          <div className="chart-header">
            <span className="chart-label">Memory Usage</span>
            <span className="chart-value ram-value">{currentRam}%</span>
          </div>
          <canvas 
            ref={ramCanvasRef} 
            width={400} 
            height={120}
            className="performance-canvas"
          ></canvas>
          <div className="chart-timeline">
            <span>60s ago</span>
            <span>Now</span>
          </div>
        </div>
      </div>

      <div className="quick-stats">
        <div className="quick-stat">
          <div className="quick-stat-icon cpu-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="4" y="4" width="16" height="16" rx="2" />
              <rect x="9" y="9" width="6" height="6" />
              <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
            </svg>
          </div>
          <div className="quick-stat-info">
            <span className="quick-stat-value">12</span>
            <span className="quick-stat-label">Cores</span>
          </div>
        </div>
        <div className="quick-stat">
          <div className="quick-stat-icon ram-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="6" width="20" height="12" rx="2" />
              <path d="M6 6v-2M10 6v-2M14 6v-2M18 6v-2" />
            </svg>
          </div>
          <div className="quick-stat-info">
            <span className="quick-stat-value">{data.totalRAM} GB</span>
            <span className="quick-stat-label">Total RAM</span>
          </div>
        </div>
        <div className="quick-stat">
          <div className="quick-stat-icon temp-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z" />
            </svg>
          </div>
          <div className="quick-stat-info">
            <span className="quick-stat-value">{data.cpuTemp}°C</span>
            <span className="quick-stat-label">CPU Temp</span>
          </div>
        </div>
        <div className="quick-stat">
          <div className="quick-stat-icon process-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
          </div>
          <div className="quick-stat-info">
            <span className="quick-stat-value">156</span>
            <span className="quick-stat-label">Processes</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceCharts;
