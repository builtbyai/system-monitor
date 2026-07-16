
import React, { useState, useEffect, useMemo } from 'react';
import './ProcessManager.css';

interface Process {
  pid: number;
  name: string;
  cpu: number;
  memory: number;
  status: 'running' | 'suspended' | 'idle';
  user: string;
  description: string;
}

const generateMockProcesses = (): Process[] => {
  const processes: Process[] = [
    { pid: 4, name: 'System', cpu: 0.1, memory: 0.2, status: 'running', user: 'SYSTEM', description: 'NT Kernel & System' },
    { pid: 496, name: 'csrss.exe', cpu: 0.3, memory: 1.2, status: 'running', user: 'SYSTEM', description: 'Client Server Runtime Process' },
    { pid: 628, name: 'wininit.exe', cpu: 0.0, memory: 0.5, status: 'running', user: 'SYSTEM', description: 'Windows Start-Up Application' },
    { pid: 896, name: 'services.exe', cpu: 0.2, memory: 2.1, status: 'running', user: 'SYSTEM', description: 'Services and Controller app' },
    { pid: 1024, name: 'svchost.exe', cpu: 1.5, memory: 45.2, status: 'running', user: 'SYSTEM', description: 'Host Process for Windows Services' },
    { pid: 1156, name: 'explorer.exe', cpu: 2.3, memory: 125.8, status: 'running', user: 'Admin', description: 'Windows Explorer' },
    { pid: 2048, name: 'chrome.exe', cpu: 8.5, memory: 892.4, status: 'running', user: 'Admin', description: 'Google Chrome' },
    { pid: 2156, name: 'chrome.exe', cpu: 3.2, memory: 245.6, status: 'running', user: 'Admin', description: 'Google Chrome (GPU Process)' },
    { pid: 2304, name: 'discord.exe', cpu: 4.1, memory: 356.2, status: 'running', user: 'Admin', description: 'Discord' },
    { pid: 2512, name: 'spotify.exe', cpu: 1.8, memory: 198.4, status: 'running', user: 'Admin', description: 'Spotify Music Player' },
    { pid: 2780, name: 'Code.exe', cpu: 6.2, memory: 524.8, status: 'running', user: 'Admin', description: 'Visual Studio Code' },
    { pid: 3024, name: 'nvcontainer.exe', cpu: 0.5, memory: 42.1, status: 'running', user: 'SYSTEM', description: 'NVIDIA Container' },
    { pid: 3256, name: 'steam.exe', cpu: 0.8, memory: 156.3, status: 'running', user: 'Admin', description: 'Steam Client' },
    { pid: 3512, name: 'WindowsTerminal.exe', cpu: 1.2, memory: 89.5, status: 'running', user: 'Admin', description: 'Windows Terminal' },
    { pid: 3840, name: 'OneDrive.exe', cpu: 0.3, memory: 67.2, status: 'running', user: 'Admin', description: 'Microsoft OneDrive' },
    { pid: 4096, name: 'SecurityHealthService.exe', cpu: 0.1, memory: 12.4, status: 'running', user: 'SYSTEM', description: 'Windows Security Health Service' },
    { pid: 4352, name: 'SearchHost.exe', cpu: 0.4, memory: 78.9, status: 'running', user: 'Admin', description: 'Windows Search' },
    { pid: 4608, name: 'RuntimeBroker.exe', cpu: 0.2, memory: 34.6, status: 'running', user: 'Admin', description: 'Runtime Broker' },
  ];
  return processes;
};

const ProcessManager: React.FC = () => {
  const [processes, setProcesses] = useState<Process[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'cpu' | 'memory' | 'pid'>('memory');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedProcess, setSelectedProcess] = useState<number | null>(null);

  useEffect(() => {
    setProcesses(generateMockProcesses());
    
    const interval = setInterval(() => {
      setProcesses(prev => prev.map(p => ({
        ...p,
        cpu: Math.max(0, Math.min(100, p.cpu + (Math.random() - 0.5) * 2)),
        memory: Math.max(0, p.memory + (Math.random() - 0.5) * 10),
      })));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const filteredProcesses = useMemo(() => {
    let result = processes;
    
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.pid.toString().includes(q)
      );
    }

    result.sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'cpu':
          comparison = a.cpu - b.cpu;
          break;
        case 'memory':
          comparison = a.memory - b.memory;
          break;
        case 'pid':
          comparison = a.pid - b.pid;
          break;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [processes, searchQuery, sortBy, sortOrder]);

  const totalCpu = processes.reduce((sum, p) => sum + p.cpu, 0);
  const totalMemory = processes.reduce((sum, p) => sum + p.memory, 0);

  const handleSort = (column: 'name' | 'cpu' | 'memory' | 'pid') => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  return (
    <div className="process-manager">
      <div className="process-header">
        <h2 className="process-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <rect x="9" y="9" width="6" height="6" />
            <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
          </svg>
          Process Manager
        </h2>
        <div className="process-stats">
          <div className="stat-pill">
            <span className="stat-label">Processes</span>
            <span className="stat-value">{processes.length}</span>
          </div>
          <div className="stat-pill cpu">
            <span className="stat-label">CPU</span>
            <span className="stat-value">{totalCpu.toFixed(1)}%</span>
          </div>
          <div className="stat-pill memory">
            <span className="stat-label">Memory</span>
            <span className="stat-value">{(totalMemory / 1024).toFixed(1)} GB</span>
          </div>
        </div>
      </div>

      <div className="process-toolbar">
        <div className="search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search processes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="toolbar-actions">
          <button className="action-btn danger" disabled={!selectedProcess}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M15 9l-6 6M9 9l6 6" />
            </svg>
            End Task
          </button>
          <button className="action-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M23 4v6h-6M1 20v-6h6" />
              <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
            </svg>
            Refresh
          </button>
        </div>
      </div>

      <div className="process-table-container">
        <table className="process-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('name')}>
                Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th onClick={() => handleSort('pid')}>
                PID {sortBy === 'pid' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th onClick={() => handleSort('cpu')}>
                CPU {sortBy === 'cpu' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th onClick={() => handleSort('memory')}>
                Memory {sortBy === 'memory' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th>Status</th>
              <th>User</th>
            </tr>
          </thead>
          <tbody>
            {filteredProcesses.map((process) => (
              <tr 
                key={process.pid}
                className={selectedProcess === process.pid ? 'selected' : ''}
                onClick={() => setSelectedProcess(process.pid)}
              >
                <td className="name-cell">
                  <div className="process-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M3 9h18M9 21V9" />
                    </svg>
                  </div>
                  <div className="process-name-info">
                    <span className="process-name">{process.name}</span>
                    <span className="process-desc">{process.description}</span>
                  </div>
                </td>
                <td className="pid-cell">{process.pid}</td>
                <td className="cpu-cell">
                  <div className="usage-bar">
                    <div 
                      className="usage-fill cpu" 
                      style={{ width: `${Math.min(process.cpu, 100)}%` }}
                    ></div>
                  </div>
                  <span>{process.cpu.toFixed(1)}%</span>
                </td>
                <td className="memory-cell">
                  <div className="usage-bar">
                    <div 
                      className="usage-fill memory" 
                      style={{ width: `${Math.min(process.memory / 10, 100)}%` }}
                    ></div>
                  </div>
                  <span>{process.memory.toFixed(1)} MB</span>
                </td>
                <td>
                  <span className={`status-badge ${process.status}`}>
                    {process.status}
                  </span>
                </td>
                <td className="user-cell">{process.user}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProcessManager;
