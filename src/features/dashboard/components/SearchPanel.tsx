
import React, { useMemo, useState } from 'react';
import './SearchPanel.css';
import { disks, searchIndexes } from '../data';

export function SearchPanel() {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    return disks
      .filter((disk) =>
        [disk.id, disk.label, disk.model, disk.type].some((field) =>
          field.toLowerCase().includes(normalized)
        )
      )
      .slice(0, 4);
  }, [query]);

  return (
    <section className="search-panel">
      <div className="search-field">
        <div>
          <div className="search-title">Search Index & Asset Finder</div>
          <div className="search-subtitle">
            Query across storage, hardware, and telemetry categories.
          </div>
        </div>
        <div className="search-input-row">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search disks, models, services…"
          />
          <button type="button">Run Query</button>
        </div>
        {query && (
          <div className="search-results">
            {results.length === 0 ? (
              <div className="search-empty">No assets found for "{query}".</div>
            ) : (
              results.map((disk) => (
                <div key={disk.id} className="search-result">
                  <span>{disk.id}: {disk.label}</span>
                  <span className="muted">{disk.model}</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
      <div className="search-indexes">
        {searchIndexes.map((index) => (
          <div key={index.label} className="index-card">
            <div className="index-title">{index.label}</div>
            <div className="index-score">{index.score}</div>
            <div className="index-bar">
              <div className="index-fill" style={{ width: `${index.score}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
