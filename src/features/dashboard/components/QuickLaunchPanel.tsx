
import React, { useEffect, useMemo, useState } from 'react';
import './QuickLaunchPanel.css';
import { shortcuts } from '../data';
import { persistence } from '../../../utils/persistence';

const ALL = 'All';

export function QuickLaunchPanel() {
  const categories = useMemo(() => [ALL, ...new Set(shortcuts.map((item) => item.category))], []);
  const [category, setCategory] = useState(ALL);
  const [pinned, setPinned] = useState<string[]>([]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const saved = await persistence.getItem('pinned-shortcuts');
      if (saved && mounted) {
        try {
          setPinned(JSON.parse(saved));
        } catch {
          setPinned([]);
        }
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    (async () => {
      await persistence.setItem('pinned-shortcuts', JSON.stringify(pinned));
    })();
  }, [pinned]);

  const results = useMemo(() => {
    const filtered = category === ALL ? shortcuts : shortcuts.filter((item) => item.category === category);
    return filtered.sort((a, b) => {
      const aPinned = pinned.includes(a.id);
      const bPinned = pinned.includes(b.id);
      if (aPinned === bPinned) return a.name.localeCompare(b.name);
      return aPinned ? -1 : 1;
    });
  }, [category, pinned]);

  const togglePin = (id: string) => {
    setPinned((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <section className="quick-launch">
      <div className="quick-launch__header">
        <div>
          <h3>Shortcut Executables</h3>
          <p>Launch your most used tools directly from the dashboard.</p>
        </div>
        <div className="quick-launch__filters">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={item === category ? 'active' : ''}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="quick-launch__grid">
        {results.map((item) => {
          const isPinned = pinned.includes(item.id);
          return (
            <article key={item.id} className="quick-launch__card">
              <div className="quick-launch__icon">{item.icon}</div>
              <div className="quick-launch__body">
                <div className="quick-launch__title">{item.name}</div>
                <div className="quick-launch__meta">
                  <span>{item.type}</span>
                  <span>{item.lastUsed}</span>
                </div>
                <div className="quick-launch__path">{item.path}</div>
              </div>
              <div className="quick-launch__actions">
                <button type="button" className="launch">
                  Launch
                </button>
                <button type="button" className="pin" onClick={() => togglePin(item.id)}>
                  {isPinned ? 'Pinned' : 'Pin'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
