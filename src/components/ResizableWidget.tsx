
import React, { useState, useRef, useCallback, ReactNode } from 'react';
import './ResizableWidget.css';

interface ResizableWidgetProps {
  children: ReactNode;
  minWidth?: number;
  minHeight?: number;
  defaultWidth?: string;
  defaultHeight?: string;
  className?: string;
  title?: string;
}

export function ResizableWidget({
  children,
  minWidth = 200,
  minHeight = 150,
  defaultWidth = '100%',
  defaultHeight = 'auto',
  className = '',
  title,
}: ResizableWidgetProps) {
  const [size, setSize] = useState({ width: defaultWidth, height: defaultHeight });
  const [isResizing, setIsResizing] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);
  const startPos = useRef({ x: 0, y: 0, width: 0, height: 0 });

  const handleMouseDown = useCallback((e: React.MouseEvent, direction: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (!widgetRef.current) return;

    const rect = widgetRef.current.getBoundingClientRect();
    startPos.current = {
      x: e.clientX,
      y: e.clientY,
      width: rect.width,
      height: rect.height,
    };

    setIsResizing(true);

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - startPos.current.x;
      const deltaY = moveEvent.clientY - startPos.current.y;

      let newWidth = startPos.current.width;
      let newHeight = startPos.current.height;

      if (direction.includes('e')) {
        newWidth = Math.max(minWidth, startPos.current.width + deltaX);
      }
      if (direction.includes('w')) {
        newWidth = Math.max(minWidth, startPos.current.width - deltaX);
      }
      if (direction.includes('s')) {
        newHeight = Math.max(minHeight, startPos.current.height + deltaY);
      }
      if (direction.includes('n')) {
        newHeight = Math.max(minHeight, startPos.current.height - deltaY);
      }

      setSize({
        width: `${newWidth}px`,
        height: `${newHeight}px`,
      });
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, [minWidth, minHeight]);

  return (
    <div
      ref={widgetRef}
      className={`resizable-widget ${className} ${isResizing ? 'resizing' : ''}`}
      style={{
        width: size.width,
        height: size.height,
        minWidth: `${minWidth}px`,
        minHeight: `${minHeight}px`,
      }}
    >
      <div className="widget-content">
        {children}
      </div>

      {/* Resize handles */}
      <div className="resize-handle resize-e" onMouseDown={(e) => handleMouseDown(e, 'e')} />
      <div className="resize-handle resize-s" onMouseDown={(e) => handleMouseDown(e, 's')} />
      <div className="resize-handle resize-se" onMouseDown={(e) => handleMouseDown(e, 'se')} />
      <div className="resize-handle resize-w" onMouseDown={(e) => handleMouseDown(e, 'w')} />
      <div className="resize-handle resize-n" onMouseDown={(e) => handleMouseDown(e, 'n')} />
      <div className="resize-handle resize-nw" onMouseDown={(e) => handleMouseDown(e, 'nw')} />
      <div className="resize-handle resize-ne" onMouseDown={(e) => handleMouseDown(e, 'ne')} />
      <div className="resize-handle resize-sw" onMouseDown={(e) => handleMouseDown(e, 'sw')} />
    </div>
  );
}
