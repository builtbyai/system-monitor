
import React, { useState, useEffect } from 'react';
import './SystemCleaner.css';

interface CleanableItem {
  id: string;
  name: string;
  category: string;
  size: number;
  selected: boolean;
  description: string;
  risk: 'safe' | 'medium' | 'high';
}

const mockCleanables: CleanableItem[] = [
  { id: '1', name: 'Windows Temp Files', category: 'System', size: 2.4 * 1024, selected: true, description: 'Temporary files created by Windows', risk: 'safe' },
  { id: '2', name: 'User Temp Files', category: 'System', size: 1.8 * 1024, selected: true, description: 'Temporary files in user profile', risk: 'safe' },
  { id: '3', name: 'Recycle Bin', category: 'System', size: 3.2 * 1024, selected: true, description: 'Deleted files in Recycle Bin', risk: 'safe' },
  { id: '4', name: 'Windows Update Cache', category: 'System', size: 5.1 * 1024, selected: false, description: 'Cached Windows updates', risk: 'medium' },
  { id: '5', name: 'System Error Reports', category: 'System', size: 0.5 * 1024, selected: true, description: 'Windows error reporting files', risk: 'safe' },
  { id: '6', name: 'Chrome Cache', category: 'Browser', size: 1.2 * 1024, selected: true, description: 'Google Chrome browser cache', risk: 'safe' },
  { id: '7', name: 'Chrome Cookies', category: 'Browser', size: 0.1 * 1024, selected: false, description: 'Browser cookies (may log you out)', risk: 'medium' },
  { id: '8', name: 'Chrome History', category: 'Browser', size: 0.05 * 1024, selected: false, description: 'Browsing history', risk: 'medium' },
  { id: '9', name: 'Firefox Cache', category: 'Browser', size: 0.8 * 1024, selected: true, description: 'Mozilla Firefox browser cache', risk: 'safe' },
  { id: '10', name: 'Edge Cache', category: 'Browser', size: 0.6 * 1024, selected: true, description: 'Microsoft Edge browser cache', risk: 'safe' },
  { id: '11', name: 'Thumbnail Cache', category: 'System', size: 0.4 * 1024, selected: true, description: 'Explorer thumbnail cache', risk: 'safe' },
  { id: '12', name: 'Log Files', category: 'Logs', size: 0.3 * 1024, selected: true, description: 'Various application log files', risk: 'safe' },
  { id: '13', name: 'Old Downloads', category: 'Downloads', size: 4.5 * 1024, selected: false, description: 'Files older than 30 days', risk: 'high' },
  { id: '14', name: 'Discord Cache', category: 'Apps', size: 0.9 * 1024, selected: true, description: 'Discord application cache', risk: 'safe' },
  { id: '15', name: 'Spotify Cache', category: 'Apps', size: 1.5 * 1024, selected: true, description: 'Spotify music cache', risk: 'safe' },
];

const SystemCleaner: React.FC = () => {
  const [items, setItems] = useState<CleanableItem[]>(mockCleanables);
  const [scanning, setScanning] = useState(false);
  const [cleaning, setCleaning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scanned, setScanned] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = ['all', ...new Set(items.map(i => i.category))];
  
  const filteredItems = activeCategory === 'all' 
    ? items 
    : items.filter(i => i.category === activeCategory);
  
  const selectedSize = items.filter(i => i.selected).reduce((acc, i) => acc + i.size, 0);
  const totalSize = items.reduce((acc, i) => acc + i.size, 0);

  const formatSize = (mb: number) => {
    if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`;
    return `${mb.toFixed(1)} MB`;
  };

  const startScan = () => {
    setScanning(true);
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setScanning(false);
          setScanned(true);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);
  };

  const startCleaning = () => {
    setCleaning(true);
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setCleaning(false);
          setItems(items.filter(i => !i.selected));
          return 100;
        }
        return prev + Math.random() * 10;
      });
    }, 150);
  };

  const toggleItem = (id: string) => {
    setItems(items.map(i => i.id === id ? { ...i, selected: !i.selected } : i));
  };

  const selectAll = (category: string) => {
    setItems(items.map(i => 
      (category === 'all' || i.category === category) ? { ...i, selected: true } : i
    ));
  };

  const deselectAll = (category: string) => {
    setItems(items.map(i => 
      (category === 'all' || i.category === category) ? { ...i, selected: false } : i
    ));
  };

  return (
    <div className="system-cleaner">
      <div className="cleaner-header">
        <h2 className="cleaner-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" />
          </svg>
          System Cleaner
        </h2>
        <div className="cleaner-stats">
          <div className="stat-box">
            <span className="stat-label">Found</span>
            <span className="stat-value">{formatSize(totalSize)}</span>
          </div>
          <div className="stat-box highlight">
            <span className="stat-label">Selected</span>
            <span className="stat-value">{formatSize(selectedSize)}</span>
          </div>
        </div>
      </div>

      {(scanning || cleaning) && (
        <div className="progress-section">
          <div className="progress-info">
            <span>{scanning ? 'Scanning system...' : 'Cleaning files...'}</span>
            <span>{Math.min(100, Math.round(progress))}%</span>
          </div>
          <div className="progress-bar-container">
            <div 
              className="progress-bar-fill"
              style={{ width: `${Math.min(100, progress)}%` }}
            ></div>
          </div>
        </div>
      )}

      <div className="cleaner-content">
        <div className="category-tabs">
          {categories.map(cat => (
            <button
              key={cat}
              className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat === 'all' ? 'All Items' : cat}
              <span className="tab-count">
                {cat === 'all' 
                  ? items.length 
                  : items.filter(i => i.category === cat).length}
              </span>
            </button>
          ))}
        </div>

        <div className="items-header">
          <button className="select-btn" onClick={() => selectAll(activeCategory)}>
            Select All
          </button>
          <button className="select-btn" onClick={() => deselectAll(activeCategory)}>
            Deselect All
          </button>
        </div>

        <div className="items-list">
          {filteredItems.map(item => (
            <div 
              key={item.id}
              className={`cleaner-item ${item.selected ? 'selected' : ''}`}
              onClick={() => toggleItem(item.id)}
            >
              <div className="item-checkbox">
                <input 
                  type="checkbox" 
                  checked={item.selected}
                  onChange={() => toggleItem(item.id)}
                />
                <span className="checkmark"></span>
              </div>
              <div className="item-icon">
                {item.category === 'Browser' && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="4" />
                    <line x1="21.17" y1="8" x2="12" y2="8" />
                    <line x1="3.95" y1="6.06" x2="8.54" y2="14" />
                    <line x1="10.88" y1="21.94" x2="15.46" y2="14" />
                  </svg>
                )}
                {item.category === 'System' && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33" />
                  </svg>
                )}
                {item.category === 'Apps' && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                  </svg>
                )}
                {item.category === 'Logs' && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                    <polyline points="14,2 14,8 20,8" />
                  </svg>
                )}
                {item.category === 'Downloads' && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                  </svg>
                )}
              </div>
              <div className="item-info">
                <div className="item-header">
                  <span className="item-name">{item.name}</span>
                  <span className={`risk-badge ${item.risk}`}>{item.risk}</span>
                </div>
                <span className="item-desc">{item.description}</span>
              </div>
              <span className="item-size">{formatSize(item.size)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="cleaner-footer">
        <div className="footer-info">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4M12 8h.01" />
          </svg>
          <span>Items marked as "high" risk may affect system functionality</span>
        </div>
        <div className="footer-actions">
          <button 
            className="scan-btn"
            onClick={startScan}
            disabled={scanning || cleaning}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            {scanned ? 'Rescan' : 'Scan System'}
          </button>
          <button 
            className="clean-btn"
            onClick={startCleaning}
            disabled={scanning || cleaning || selectedSize === 0}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" />
            </svg>
            Clean {formatSize(selectedSize)}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SystemCleaner;
