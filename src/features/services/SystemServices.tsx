
import React, { useState, useMemo } from 'react';
import './SystemServices.css';

interface Service {
  name: string;
  displayName: string;
  status: 'running' | 'stopped' | 'starting' | 'stopping';
  startType: 'automatic' | 'manual' | 'disabled';
  description: string;
}

const mockServices: Service[] = [
  { name: 'wuauserv', displayName: 'Windows Update', status: 'running', startType: 'automatic', description: 'Enables the detection, download, and installation of updates' },
  { name: 'BITS', displayName: 'Background Intelligent Transfer', status: 'running', startType: 'automatic', description: 'Transfers files in the background using idle network bandwidth' },
  { name: 'WinDefend', displayName: 'Windows Defender Antivirus', status: 'running', startType: 'automatic', description: 'Helps protect users from malware and other potentially unwanted software' },
  { name: 'Spooler', displayName: 'Print Spooler', status: 'running', startType: 'automatic', description: 'Loads files to memory for later printing' },
  { name: 'Themes', displayName: 'Themes', status: 'running', startType: 'automatic', description: 'Provides user experience theme management' },
  { name: 'AudioSrv', displayName: 'Windows Audio', status: 'running', startType: 'automatic', description: 'Manages audio for Windows-based programs' },
  { name: 'Dhcp', displayName: 'DHCP Client', status: 'running', startType: 'automatic', description: 'Registers and updates IP addresses and DNS records' },
  { name: 'Dnscache', displayName: 'DNS Client', status: 'running', startType: 'automatic', description: 'Caches Domain Name System (DNS) names' },
  { name: 'EventLog', displayName: 'Windows Event Log', status: 'running', startType: 'automatic', description: 'Manages events and event logs' },
  { name: 'Schedule', displayName: 'Task Scheduler', status: 'running', startType: 'automatic', description: 'Enables a user to configure and schedule automated tasks' },
  { name: 'RemoteRegistry', displayName: 'Remote Registry', status: 'stopped', startType: 'disabled', description: 'Enables remote users to modify registry settings' },
  { name: 'Fax', displayName: 'Fax', status: 'stopped', startType: 'manual', description: 'Enables you to send and receive faxes' },
  { name: 'XboxGipSvc', displayName: 'Xbox Accessory Management', status: 'stopped', startType: 'manual', description: 'Manages connected Xbox accessories' },
  { name: 'WSearch', displayName: 'Windows Search', status: 'running', startType: 'automatic', description: 'Provides content indexing and property caching' },
  { name: 'Netlogon', displayName: 'Netlogon', status: 'stopped', startType: 'manual', description: 'Maintains a secure channel between this computer and the DC' },
];

const SystemServices: React.FC = () => {
  const [services, setServices] = useState<Service[]>(mockServices);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'running' | 'stopped'>('all');

  const filteredServices = useMemo(() => {
    let result = services;

    if (filter !== 'all') {
      result = result.filter(s => s.status === filter);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(s => 
        s.name.toLowerCase().includes(q) ||
        s.displayName.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
    }

    return result;
  }, [services, filter, searchQuery]);

  const runningCount = services.filter(s => s.status === 'running').length;
  const stoppedCount = services.filter(s => s.status === 'stopped').length;

  const toggleService = (name: string) => {
    setServices(prev => prev.map(s => {
      if (s.name === name) {
        return {
          ...s,
          status: s.status === 'running' ? 'stopped' : 'running'
        };
      }
      return s;
    }));
  };

  return (
    <div className="system-services">
      <div className="services-header">
        <h2 className="services-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4" />
          </svg>
          System Services
        </h2>
        <div className="services-stats">
          <div className="stat-badge running">
            <span className="badge-dot"></span>
            {runningCount} Running
          </div>
          <div className="stat-badge stopped">
            <span className="badge-dot"></span>
            {stoppedCount} Stopped
          </div>
        </div>
      </div>

      <div className="services-toolbar">
        <div className="search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="filter-tabs">
          <button 
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({services.length})
          </button>
          <button 
            className={`filter-tab ${filter === 'running' ? 'active' : ''}`}
            onClick={() => setFilter('running')}
          >
            Running ({runningCount})
          </button>
          <button 
            className={`filter-tab ${filter === 'stopped' ? 'active' : ''}`}
            onClick={() => setFilter('stopped')}
          >
            Stopped ({stoppedCount})
          </button>
        </div>
      </div>

      <div className="services-list">
        {filteredServices.map((service) => (
          <div key={service.name} className={`service-card ${service.status}`}>
            <div className="service-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0" />
              </svg>
            </div>
            <div className="service-info">
              <div className="service-header-row">
                <span className="service-name">{service.displayName}</span>
                <span className={`status-indicator ${service.status}`}>
                  <span className="indicator-dot"></span>
                  {service.status}
                </span>
              </div>
              <span className="service-system-name">{service.name}</span>
              <span className="service-desc">{service.description}</span>
              <div className="service-meta">
                <span className={`start-type ${service.startType}`}>{service.startType}</span>
              </div>
            </div>
            <div className="service-actions">
              <button 
                className={`service-toggle ${service.status === 'running' ? 'stop' : 'start'}`}
                onClick={() => toggleService(service.name)}
              >
                {service.status === 'running' ? (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="6" y="4" width="4" height="16" />
                      <rect x="14" y="4" width="4" height="16" />
                    </svg>
                    Stop
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    Start
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SystemServices;
