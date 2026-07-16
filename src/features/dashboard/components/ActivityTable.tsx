
import React from 'react';
import './ActivityTable.css';

const rows = [
  { name: 'Search Index Update', status: 'Complete', time: '04:21', owner: 'Service' },
  { name: 'Disk Scan U:', status: 'Running', time: '04:10', owner: 'Scheduler' },
  { name: 'Patch Catalog Sync', status: 'Queued', time: '03:55', owner: 'Control Plane' },
  { name: 'Process Snapshot', status: 'Complete', time: '03:41', owner: 'Agent' },
  { name: 'Telemetry Compression', status: 'Complete', time: '03:25', owner: 'Edge Node' },
];

export function ActivityTable() {
  return (
    <section className="activity-table">
      <h3>Active Workloads</h3>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Status</th>
              <th>Start Time</th>
              <th>Owner</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name}>
                <td>{row.name}</td>
                <td><span className={`status-pill ${row.status.toLowerCase()}`}>{row.status}</span></td>
                <td>{row.time}</td>
                <td>{row.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
