
import React from 'react';
import './ServiceHealthPanel.css';
import { serviceStatus, tasks } from '../data';

export function ServiceHealthPanel() {
  return (
    <section className="service-panel">
      <h3>Service Health & Queue</h3>
      <p>Active service monitors and scheduled actions.</p>
      <div className="service-list">
        {serviceStatus.map((service) => (
          <div key={service.name} className="service-row">
            <span>{service.name}</span>
            <span className={`service-tag ${service.status.toLowerCase()}`}>{service.status}</span>
          </div>
        ))}
      </div>
      <div className="task-list">
        {tasks.map((task) => (
          <div key={task.name} className="task-row">
            <span>{task.name}</span>
            <span className="task-meta">{task.status} • {task.eta}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
