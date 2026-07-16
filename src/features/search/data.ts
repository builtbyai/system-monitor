
export type FileRecord = {
  id: string;
  name: string;
  path: string;
  type: string;
  sizeKB: number;
  modified: string;
  tags: string[];
};

export const fileIndex: FileRecord[] = [
  { id: '1', name: 'SystemAudit_2026-01-20.html', path: 'C:\\Reports\\System', type: 'HTML', sizeKB: 812, modified: '2026-01-20 04:41', tags: ['report', 'audit'] },
  { id: '2', name: 'DiskReport_WORKSTATION-01_20260120.html', path: 'C:\\Reports\\Disk', type: 'HTML', sizeKB: 1044, modified: '2026-01-20 04:38', tags: ['disk', 'report'] },
  { id: '3', name: 'telemetry-core.db', path: 'C:\\ProgramData\\Everything', type: 'DB', sizeKB: 643512, modified: '2026-01-20 04:35', tags: ['index', 'database'] },
  { id: '4', name: 'everything.ini', path: 'C:\\ProgramData\\Everything', type: 'INI', sizeKB: 42, modified: '2026-01-19 23:12', tags: ['config'] },
  { id: '5', name: 'Everything64.exe', path: 'C:\\Program Files\\Everything', type: 'EXE', sizeKB: 17488, modified: '2026-01-05 09:20', tags: ['binary'] },
  { id: '6', name: 'SystemDiagnostics.ps1', path: 'C:\\Scripts\\Diagnostics', type: 'PS1', sizeKB: 68, modified: '2026-01-20 02:15', tags: ['script'] },
  { id: '7', name: 'NetworkSnapshot.json', path: 'C:\\Reports\\Network', type: 'JSON', sizeKB: 134, modified: '2026-01-20 03:50', tags: ['network', 'snapshot'] },
  { id: '8', name: 'StartupInventory.csv', path: 'C:\\Reports\\Startup', type: 'CSV', sizeKB: 92, modified: '2026-01-20 03:25', tags: ['startup'] },
  { id: '9', name: 'DriverCatalog.zip', path: 'D:\\Updates\\Drivers', type: 'ZIP', sizeKB: 245000, modified: '2026-01-18 19:04', tags: ['drivers', 'update'] },
  { id: '10', name: 'Readme.md', path: 'C:\\Scripts\\Diagnostics', type: 'MD', sizeKB: 18, modified: '2026-01-17 14:40', tags: ['docs'] },
  { id: '11', name: 'SecuritySignals.log', path: 'E:\\Telemetry\\Logs', type: 'LOG', sizeKB: 1842, modified: '2026-01-20 04:10', tags: ['security'] },
  { id: '12', name: 'MemoryDump_2026-01-19.dmp', path: 'E:\\Telemetry\\Crash', type: 'DMP', sizeKB: 824000, modified: '2026-01-19 22:07', tags: ['crash'] },
  { id: '13', name: 'Backup_Incremental_01.bak', path: 'T:\\Backups', type: 'BAK', sizeKB: 120440, modified: '2026-01-20 01:40', tags: ['backup'] },
  { id: '14', name: 'Backup_Incremental_02.bak', path: 'T:\\Backups', type: 'BAK', sizeKB: 128200, modified: '2026-01-20 03:42', tags: ['backup'] },
  { id: '15', name: 'GPUProfile.xml', path: 'C:\\Reports\\Hardware', type: 'XML', sizeKB: 52, modified: '2026-01-20 03:10', tags: ['hardware'] },
  { id: '16', name: 'TelemetryPipe.dll', path: 'C:\\Program Files\\TelemetryAgent', type: 'DLL', sizeKB: 4020, modified: '2026-01-19 08:12', tags: ['agent'] },
  { id: '17', name: 'PatchCatalog_2026-01.json', path: 'C:\\Updates', type: 'JSON', sizeKB: 620, modified: '2026-01-20 02:05', tags: ['patch'] },
  { id: '18', name: 'DailySnapshot_2026-01-20.csv', path: 'C:\\Reports\\Daily', type: 'CSV', sizeKB: 210, modified: '2026-01-20 04:05', tags: ['snapshot'] },
  { id: '19', name: 'UserTelemetry.evtx', path: 'E:\\Telemetry\\EventLogs', type: 'EVTX', sizeKB: 780, modified: '2026-01-20 04:02', tags: ['event'] },
  { id: '20', name: 'License_Everything.txt', path: 'C:\\Program Files\\Everything', type: 'TXT', sizeKB: 12, modified: '2025-12-15 10:12', tags: ['license'] },
  { id: '21', name: 'control-plane.exe', path: 'C:\\Program Files\\Acme\\ControlPlane', type: 'EXE', sizeKB: 22400, modified: '2026-01-19 18:01', tags: ['service'] },
  { id: '22', name: 'storage-health.json', path: 'C:\\Reports\\Storage', type: 'JSON', sizeKB: 88, modified: '2026-01-20 04:11', tags: ['storage'] },
  { id: '23', name: 'system-profile.yaml', path: 'C:\\Configs', type: 'YAML', sizeKB: 9, modified: '2026-01-10 09:54', tags: ['config'] },
  { id: '24', name: 'incident-runbook.pdf', path: 'C:\\Docs\\Runbooks', type: 'PDF', sizeKB: 5800, modified: '2025-12-22 12:20', tags: ['docs'] },
  { id: '25', name: 'UptimeMonitor.ps1', path: 'C:\\Scripts\\Monitoring', type: 'PS1', sizeKB: 36, modified: '2026-01-19 15:22', tags: ['script'] },
  { id: '26', name: 'NetworkMap.vsdx', path: 'C:\\Docs\\Network', type: 'VSDX', sizeKB: 2420, modified: '2026-01-08 11:12', tags: ['diagram'] },
  { id: '27', name: 'ProcessSnapshot_2026-01-20.json', path: 'C:\\Reports\\Processes', type: 'JSON', sizeKB: 340, modified: '2026-01-20 03:41', tags: ['process'] },
  { id: '28', name: 'EdgeNodeTelemetry.bin', path: 'E:\\Telemetry\\Edges', type: 'BIN', sizeKB: 98000, modified: '2026-01-20 03:25', tags: ['telemetry'] },
  { id: '29', name: 'Readme-System.txt', path: 'C:\\Docs', type: 'TXT', sizeKB: 6, modified: '2025-11-10 09:30', tags: ['docs'] },
  { id: '30', name: 'LocalDB_Snapshot.db', path: 'D:\\Indexes', type: 'DB', sizeKB: 325000, modified: '2026-01-20 00:10', tags: ['index'] },
];

export const fileLists: Record<string, string[]> = {
  'audit-reports': [
    'C:\\Reports\\System\\SystemAudit_2026-01-20.html',
    'C:\\Reports\\Disk\\DiskReport_WORKSTATION-01_20260120.html',
    'C:\\Reports\\Storage\\storage-health.json',
    'C:\\Reports\\Daily\\DailySnapshot_2026-01-20.csv',
  ],
  'telemetry-core': [
    'E:\\Telemetry\\Logs\\SecuritySignals.log',
    'E:\\Telemetry\\Crash\\MemoryDump_2026-01-19.dmp',
    'E:\\Telemetry\\EventLogs\\UserTelemetry.evtx',
    'E:\\Telemetry\\Edges\\EdgeNodeTelemetry.bin',
  ],
  'startup-baseline': [
    'C:\\Reports\\Startup\\StartupInventory.csv',
    'C:\\Updates\\PatchCatalog_2026-01.json',
    'C:\\Scripts\\Monitoring\\UptimeMonitor.ps1',
  ],
};

export const dbInfo = {
  name: 'everything-telemetry.db',
  path: 'C:\\ProgramData\\Everything',
  version: '1.5.0',
  lastIndexed: '2026-01-20 04:35',
  totalFiles: 1284021,
  totalFolders: 214980,
};
