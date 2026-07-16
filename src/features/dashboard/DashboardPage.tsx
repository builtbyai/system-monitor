
import React from 'react';
import './DashboardPage.css';
import { HeaderBar } from './components/HeaderBar';
import { SearchPanel } from './components/SearchPanel';
import { StatsStrip } from './components/StatsStrip';
import { LineChartCard } from './components/LineChartCard';
import { RadialGaugeCard } from './components/RadialGaugeCard';
import { IndexScoreCard } from './components/IndexScoreCard';
import { DiskGrid } from './components/DiskGrid';
import { AlertsPanel } from './components/AlertsPanel';
import { ResourceBars } from './components/ResourceBars';
import { ServiceHealthPanel } from './components/ServiceHealthPanel';
import { ActivityTable } from './components/ActivityTable';
import { SearchConsolePanel } from '../search/SearchConsolePanel';
import { ThemeMode } from '../../App';
import { Sidebar } from './components/Sidebar';
import { QuickLaunchPanel } from './components/QuickLaunchPanel';
import { AutomationPanel } from './components/AutomationPanel';

type DashboardPageProps = {
  theme: ThemeMode;
  onToggleTheme: () => void;
};

export function DashboardPage({ theme, onToggleTheme }: DashboardPageProps) {
  return (
    <div className="dashboard-shell">
      <Sidebar />
      <main className="dashboard-content">
        <HeaderBar theme={theme} onToggleTheme={onToggleTheme} />
        <SearchPanel />
        <QuickLaunchPanel />
        <StatsStrip />
        <div className="dashboard-grid">
          <LineChartCard />
          <RadialGaugeCard />
          <IndexScoreCard />
          <ResourceBars />
          <AlertsPanel />
          <ServiceHealthPanel />
          <AutomationPanel />
        </div>
        <SearchConsolePanel />
        <DiskGrid />
        <ActivityTable />
      </main>
    </div>
  );
}
