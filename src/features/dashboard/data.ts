
export type Disk = {
  id: string;
  label: string;
  type: string;
  model: string;
  health: 'OK' | 'WARNING' | 'CRITICAL';
  totalGB: number;
  usedGB: number;
};

export type TimelinePoint = {
  time: string;
  cpu: number;
  memory: number;
  disk: number;
  network: number;
};

export type Alert = {
  level: 'info' | 'warning' | 'critical';
  message: string;
  time: string;
};

export type Shortcut = {
  id: string;
  name: string;
  category: string;
  type: string;
  path: string;
  icon: string;
  lastUsed: string;
};

export const disks: Disk[] = [
  { id: 'C', label: 'Local C 4TB', type: 'SSD', model: 'Samsung SSD 860 QVO 4TB', health: 'OK', totalGB: 3725.25, usedGB: 1478.21 },
  { id: 'D', label: 'Workspace', type: 'SSD', model: 'Samsung PSSD T7', health: 'OK', totalGB: 1854.36, usedGB: 454.6 },
  { id: 'E', label: 'SATA Archive', type: 'HDD', model: 'Hitachi HUS724040ALE641', health: 'WARNING', totalGB: 3720.05, usedGB: 2881.89 },
  { id: 'L', label: 'New L NVME', type: 'SSD', model: 'KPART512GBC2DVT', health: 'WARNING', totalGB: 472.12, usedGB: 335.52 },
  { id: 'U', label: '500SATA', type: 'HDD', model: 'Hitachi HDS721050CLA362', health: 'CRITICAL', totalGB: 465.27, usedGB: 390.79 },
  { id: 'F', label: 'System Reserved', type: 'SYSTEM', model: 'EFI', health: 'OK', totalGB: 0.5, usedGB: 0.02 },
  { id: 'G', label: 'Removable', type: 'USB', model: 'SanDisk Extreme', health: 'OK', totalGB: 512, usedGB: 378.9 },
  { id: 'T', label: 'New Volume', type: 'SSD', model: 'Crucial MX500', health: 'OK', totalGB: 1000, usedGB: 574.1 }
];

export const timeline: TimelinePoint[] = [
  { time: '00:00', cpu: 28, memory: 34, disk: 42, network: 12 },
  { time: '01:00', cpu: 34, memory: 36, disk: 38, network: 20 },
  { time: '02:00', cpu: 41, memory: 40, disk: 45, network: 16 },
  { time: '03:00', cpu: 37, memory: 45, disk: 52, network: 24 },
  { time: '04:00', cpu: 52, memory: 49, disk: 58, network: 30 },
  { time: '05:00', cpu: 46, memory: 44, disk: 49, network: 18 },
  { time: '06:00', cpu: 39, memory: 41, disk: 46, network: 15 },
  { time: '07:00', cpu: 44, memory: 43, disk: 54, network: 22 },
  { time: '08:00', cpu: 61, memory: 48, disk: 61, network: 34 },
  { time: '09:00', cpu: 57, memory: 52, disk: 64, network: 39 },
  { time: '10:00', cpu: 49, memory: 54, disk: 60, network: 28 },
  { time: '11:00', cpu: 55, memory: 57, disk: 66, network: 31 },
];

export const alerts: Alert[] = [
  { level: 'info', message: 'System audit completed successfully.', time: '2026-01-20 04:37' },
  { level: 'warning', message: 'E: disk usage crossed 75% threshold.', time: '2026-01-20 03:58' },
  { level: 'warning', message: 'L: NVMe temperature reached 62°C.', time: '2026-01-20 03:31' },
  { level: 'critical', message: 'U: volume health degraded, SMART warnings detected.', time: '2026-01-20 02:49' },
];

export const searchIndexes = [
  { label: 'Process Intelligence', score: 86 },
  { label: 'Threat Signals', score: 62 },
  { label: 'Telemetry Integrity', score: 91 },
  { label: 'Storage Efficiency', score: 74 },
  { label: 'Network Latency', score: 58 },
];

export const serviceStatus = [
  { name: 'Security Center', status: 'Healthy' },
  { name: 'Update Service', status: 'Healthy' },
  { name: 'Backup Engine', status: 'Warning' },
  { name: 'Sensor Telemetry', status: 'Healthy' },
  { name: 'Remote Agent', status: 'Critical' },
];

export const tasks = [
  { name: 'Disk Optimization', status: 'Scheduled', eta: '02:00 AM' },
  { name: 'Full Malware Scan', status: 'Running', eta: '35 min' },
  { name: 'Driver Inventory', status: 'Queued', eta: '12 min' },
];

export const shortcuts: Shortcut[] = [
  {
    id: 'ps',
    name: 'PowerShell Core',
    category: 'Utilities',
    type: 'CLI',
    path: 'C:\\Program Files\\PowerShell\\7\\pwsh.exe',
    icon: '🧰',
    lastUsed: '2 mins ago',
  },
  {
    id: 'taskmgr',
    name: 'Task Manager',
    category: 'Utilities',
    type: 'System',
    path: 'C:\\Windows\\System32\\Taskmgr.exe',
    icon: '🧭',
    lastUsed: 'Today 04:10',
  },
  {
    id: 'defender',
    name: 'Windows Security',
    category: 'Security',
    type: 'Protection',
    path: 'windowsdefender://',
    icon: '🛡️',
    lastUsed: 'Yesterday',
  },
  {
    id: 'everything',
    name: 'Everything Search',
    category: 'Utilities',
    type: 'Index',
    path: 'C:\\Program Files\\Everything\\Everything64.exe',
    icon: '🔍',
    lastUsed: 'Today 03:50',
  },
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    category: 'Developer',
    type: 'IDE',
    path: 'C:\\Users\\demo\\AppData\\Local\\Programs\\Microsoft VS Code\\Code.exe',
    icon: '🧑‍💻',
    lastUsed: 'Today 02:12',
  },
  {
    id: 'steam',
    name: 'Steam',
    category: 'Media',
    type: 'Gaming',
    path: 'C:\\Program Files (x86)\\Steam\\steam.exe',
    icon: '🎮',
    lastUsed: '2 days ago',
  },
  {
    id: 'chrome',
    name: 'Chrome',
    category: 'Productivity',
    type: 'Browser',
    path: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    icon: '🌐',
    lastUsed: 'Today 01:58',
  },
  {
    id: 'discord',
    name: 'Discord',
    category: 'Communication',
    type: 'Chat',
    path: 'C:\\Users\\demo\\AppData\\Local\\Discord\\Update.exe',
    icon: '💬',
    lastUsed: 'Today 00:40',
  },
  {
    id: 'backup',
    name: 'Backup Console',
    category: 'Utilities',
    type: 'Service',
    path: 'C:\\Program Files\\Acme\\BackupEngine\\backup-console.exe',
    icon: '🗂️',
    lastUsed: 'Today 02:05',
  },
];
