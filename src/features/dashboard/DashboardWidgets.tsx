
import React, { useState, useEffect, useCallback, useRef } from 'react';
import './DashboardWidgets.css';
import { SystemData } from '../../App';
import { persistence } from '../../utils/persistence';
import SystemOverviewWidget from './widgets/SystemOverviewWidget';
import PerformanceWidget from './widgets/PerformanceWidget';
import StorageWidget from './widgets/StorageWidget';
import NetworkWidget from './widgets/NetworkWidget';
import StartupWidget from './widgets/StartupWidget';
import LogsWidget from './widgets/LogsWidget';
import QuickLaunchWidget from './widgets/QuickLaunchWidget';

interface WidgetConfig {
  id: string;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  minWidth: number;
  minHeight: number;
  visible: boolean;
}

interface DashboardWidgetsProps {
  data: SystemData;
}

const defaultWidgets: WidgetConfig[] = [
  { id: 'quicklaunch', title: 'Quick Launch', x: 0, y: 0, width: 12, height: 2, minWidth: 6, minHeight: 2, visible: true },
  { id: 'system', title: 'System Overview', x: 0, y: 2, width: 4, height: 4, minWidth: 3, minHeight: 3, visible: true },
  { id: 'performance', title: 'Performance', x: 4, y: 2, width: 8, height: 4, minWidth: 4, minHeight: 3, visible: true },
  { id: 'storage', title: 'Storage', x: 0, y: 6, width: 12, height: 3, minWidth: 6, minHeight: 2, visible: true },
  { id: 'network', title: 'Network', x: 0, y: 9, width: 4, height: 4, minWidth: 3, minHeight: 3, visible: true },
  { id: 'startup', title: 'Startup Apps', x: 4, y: 9, width: 4, height: 4, minWidth: 3, minHeight: 3, visible: true },
  { id: 'logs', title: 'Logs & Alerts', x: 8, y: 9, width: 4, height: 4, minWidth: 3, minHeight: 3, visible: true },
];

const GRID_COLS = 12;
const CELL_HEIGHT = 80;
const GAP = 16;

const DashboardWidgets: React.FC<DashboardWidgetsProps> = ({ data }) => {
  const [widgets, setWidgets] = useState<WidgetConfig[]>(defaultWidgets);
  const [dragging, setDragging] = useState<string | null>(null);
  const [resizing, setResizing] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [editMode, setEditMode] = useState(false);
  const [showWidgetMenu, setShowWidgetMenu] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Load saved layout
  useEffect(() => {
    const loadLayout = async () => {
      const saved = await persistence.getItem('dashboard-layout');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setWidgets(parsed);
        } catch {}
      }
    };
    loadLayout();
  }, []);

  // Save layout
  const saveLayout = useCallback(async (newWidgets: WidgetConfig[]) => {
    await persistence.setItem('dashboard-layout', JSON.stringify(newWidgets));
  }, []);

  const getContainerWidth = () => {
    return containerRef.current?.offsetWidth || 1200;
  };

  const getCellWidth = () => {
    const containerWidth = getContainerWidth();
    return (containerWidth - GAP * (GRID_COLS - 1)) / GRID_COLS;
  };

  const snapToGrid = (value: number, cellSize: number) => {
    return Math.round(value / (cellSize + GAP));
  };

  const handleDragStart = useCallback((e: React.MouseEvent, widgetId: string) => {
    if (!editMode) return;
    e.preventDefault();
    const widget = widgets.find(w => w.id === widgetId);
    if (!widget) return;

    const cellWidth = getCellWidth();
    const rect = (e.target as HTMLElement).closest('.dashboard-widget')?.getBoundingClientRect();
    if (!rect) return;

    setDragging(widgetId);
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, [editMode, widgets]);

  const handleResizeStart = useCallback((e: React.MouseEvent, widgetId: string) => {
    if (!editMode) return;
    e.preventDefault();
    e.stopPropagation();
    setResizing(widgetId);
  }, [editMode]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const cellWidth = getCellWidth();

    if (dragging) {
      const x = e.clientX - containerRect.left - dragOffset.x;
      const y = e.clientY - containerRect.top - dragOffset.y;

      const gridX = Math.max(0, Math.min(GRID_COLS - 1, snapToGrid(x, cellWidth)));
      const gridY = Math.max(0, snapToGrid(y, CELL_HEIGHT));

      setWidgets(prev => prev.map(w => {
        if (w.id === dragging) {
          const maxX = GRID_COLS - w.width;
          return { ...w, x: Math.min(gridX, maxX), y: gridY };
        }
        return w;
      }));
    }

    if (resizing) {
      const widget = widgets.find(w => w.id === resizing);
      if (!widget) return;

      const widgetElement = document.querySelector(`[data-widget-id="${resizing}"]`);
      if (!widgetElement) return;
      const widgetRect = widgetElement.getBoundingClientRect();

      const newWidth = Math.max(widget.minWidth, snapToGrid(e.clientX - widgetRect.left, cellWidth) + 1);
      const newHeight = Math.max(widget.minHeight, snapToGrid(e.clientY - widgetRect.top, CELL_HEIGHT) + 1);

      setWidgets(prev => prev.map(w => {
        if (w.id === resizing) {
          return {
            ...w,
            width: Math.min(newWidth, GRID_COLS - w.x),
            height: newHeight,
          };
        }
        return w;
      }));
    }
  }, [dragging, resizing, dragOffset, widgets]);

  const handleMouseUp = useCallback(() => {
    if (dragging || resizing) {
      setDragging(null);
      setResizing(null);
      saveLayout(widgets);
    }
  }, [dragging, resizing, widgets, saveLayout]);

  useEffect(() => {
    if (dragging || resizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [dragging, resizing, handleMouseMove, handleMouseUp]);

  const toggleWidget = (id: string) => {
    const newWidgets = widgets.map(w => 
      w.id === id ? { ...w, visible: !w.visible } : w
    );
    setWidgets(newWidgets);
    saveLayout(newWidgets);
  };

  const resetLayout = async () => {
    setWidgets(defaultWidgets);
    await saveLayout(defaultWidgets);
  };

  const renderWidget = (widget: WidgetConfig) => {
    switch (widget.id) {
      case 'quicklaunch':
        return <QuickLaunchWidget />;
      case 'system':
        return <SystemOverviewWidget data={data} />;
      case 'performance':
        return <PerformanceWidget data={data} />;
      case 'storage':
        return <StorageWidget drives={data.drives} />;
      case 'network':
        return <NetworkWidget networks={data.network} />;
      case 'startup':
        return <StartupWidget apps={data.startupApps} />;
      case 'logs':
        return <LogsWidget logs={data.logs} />;
      default:
        return null;
    }
  };

  const cellWidth = getCellWidth();

  return (
    <div className="dashboard-widgets-container">
      <div className="dashboard-toolbar">
        <div className="toolbar-left">
          <h2 className="dashboard-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="9" rx="1" />
              <rect x="14" y="3" width="7" height="5" rx="1" />
              <rect x="14" y="12" width="7" height="9" rx="1" />
              <rect x="3" y="16" width="7" height="5" rx="1" />
            </svg>
            Dashboard
          </h2>
        </div>
        <div className="toolbar-right">
          <button 
            className={`toolbar-btn ${editMode ? 'active' : ''}`}
            onClick={() => setEditMode(!editMode)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            {editMode ? 'Done Editing' : 'Edit Layout'}
          </button>
          <div className="widget-menu-container">
            <button 
              className="toolbar-btn"
              onClick={() => setShowWidgetMenu(!showWidgetMenu)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
              Widgets
            </button>
            {showWidgetMenu && (
              <div className="widget-menu">
                <div className="widget-menu-header">
                  <span>Toggle Widgets</span>
                  <button onClick={resetLayout} className="reset-btn">
                    Reset Layout
                  </button>
                </div>
                {widgets.map(w => (
                  <label key={w.id} className="widget-toggle">
                    <input
                      type="checkbox"
                      checked={w.visible}
                      onChange={() => toggleWidget(w.id)}
                    />
                    <span className="toggle-checkmark"></span>
                    {w.title}
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div 
        ref={containerRef}
        className={`widgets-grid ${editMode ? 'edit-mode' : ''}`}
        style={{
          position: 'relative',
          minHeight: Math.max(...widgets.filter(w => w.visible).map(w => (w.y + w.height) * (CELL_HEIGHT + GAP))) + 'px',
        }}
      >
        {editMode && (
          <div className="grid-overlay">
            {Array.from({ length: GRID_COLS }).map((_, i) => (
              <div key={i} className="grid-column" style={{ left: `${(i / GRID_COLS) * 100}%` }} />
            ))}
          </div>
        )}
        
        {widgets.filter(w => w.visible).map(widget => {
          const style: React.CSSProperties = {
            position: 'absolute',
            left: `calc(${(widget.x / GRID_COLS) * 100}% + ${widget.x > 0 ? GAP * (widget.x / GRID_COLS) : 0}px)`,
            top: widget.y * (CELL_HEIGHT + GAP),
            width: `calc(${(widget.width / GRID_COLS) * 100}% - ${GAP - (widget.width / GRID_COLS) * GAP}px)`,
            height: widget.height * CELL_HEIGHT + (widget.height - 1) * GAP,
            transition: dragging === widget.id || resizing === widget.id ? 'none' : 'all 0.2s ease',
          };

          return (
            <div
              key={widget.id}
              data-widget-id={widget.id}
              className={`dashboard-widget ${dragging === widget.id ? 'dragging' : ''} ${resizing === widget.id ? 'resizing' : ''}`}
              style={style}
            >
              {editMode && (
                <div 
                  className="widget-drag-handle"
                  onMouseDown={(e) => handleDragStart(e, widget.id)}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="9" cy="5" r="1" />
                    <circle cx="9" cy="12" r="1" />
                    <circle cx="9" cy="19" r="1" />
                    <circle cx="15" cy="5" r="1" />
                    <circle cx="15" cy="12" r="1" />
                    <circle cx="15" cy="19" r="1" />
                  </svg>
                  <span>{widget.title}</span>
                </div>
              )}
              <div className="widget-content">
                {renderWidget(widget)}
              </div>
              {editMode && (
                <div 
                  className="widget-resize-handle"
                  onMouseDown={(e) => handleResizeStart(e, widget.id)}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15l-6 6M21 9l-12 12" />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DashboardWidgets;
