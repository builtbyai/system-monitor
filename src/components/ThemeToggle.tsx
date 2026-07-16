
import React from 'react';
import './ThemeToggle.css';

type ThemeToggleProps = {
  theme: 'light' | 'dark';
  onToggle: () => void;
};

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button type="button" className="theme-toggle" onClick={onToggle} aria-label="Toggle theme">
      <span className="theme-icon">{theme === 'dark' ? '🌙' : '☀️'}</span>
      <span className="theme-label">{theme === 'dark' ? 'Dark' : 'Light'} Mode</span>
    </button>
  );
}
