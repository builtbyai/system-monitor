
export const clamp = (value: number, min = 0, max = 100) =>
  Math.min(Math.max(value, min), max);

export const formatGB = (value: number) =>
  value >= 1000 ? `${value.toFixed(2)} TB` : `${value.toFixed(2)} GB`;

export const percent = (used: number, total: number) =>
  total === 0 ? 0 : Math.round((used / total) * 1000) / 10;

export const formatPercent = (value: number) => `${value.toFixed(1)}%`;

export const pickAccent = (value: number) => {
  if (value >= 85) return 'var(--red)';
  if (value >= 70) return 'var(--yellow)';
  return 'var(--accent)';
};
