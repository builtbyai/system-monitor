
import React, { useEffect, useMemo, useState } from 'react';
import './SearchConsolePanel.css';
import { dbInfo, fileIndex, fileLists } from './data';
import { formatSize, parseCommand, searchIndex } from './utils';

type IndexState = {
  lastIndexed: string;
  totalFiles: number;
  totalFolders: number;
};

const helpLines = [
  '-filename <filename>   Search for a file or folder by filename.',
  '-search <text>         Set the search.',
  '-regex                Enable Regex.',
  '-case                 Enable case matching.',
  '-matchpath            Enable full path matching.',
  '-wholeword            Enable match whole word.',
  '-name-part <name>     Search for the name part of a filename.',
  '-path <path>          Search for a path.',
  '-parent <path>        Search for files and folders in the specified folder.',
  '-filelist <filename>  Open a file list.',
  '-sort <name>          Set the sort to name | size | modified | type | path.',
  '-sort-ascending       Sort ascending.',
  '-sort-descending      Sort descending.',
];

export function SearchConsolePanel() {
  const [command, setCommand] = useState('-search "report" -matchpath -sort modified -sort-descending');
  const [indexState, setIndexState] = useState<IndexState>({
    lastIndexed: dbInfo.lastIndexed,
    totalFiles: dbInfo.totalFiles,
    totalFolders: dbInfo.totalFolders,
  });

  const parsed = useMemo(() => parseCommand(command), [command]);

  const fileListResults = useMemo(() => {
    if (!parsed.options.fileList) return null;
    const list = fileLists[parsed.options.fileList];
    if (!list) return [];
    return fileIndex.filter((record) => list.includes(`${record.path}\\${record.name}`));
  }, [parsed.options.fileList]);

  const results = useMemo(() => {
    if (parsed.showHelp) return [];
    if (parsed.options.fileList) {
      return fileListResults || [];
    }
    return searchIndex(fileIndex, parsed.query, parsed.options).slice(0, 120);
  }, [parsed, fileListResults]);

  useEffect(() => {
    if (!parsed.query && !parsed.options.fileList) {
      setCommand('-search "report" -matchpath -sort modified -sort-descending');
    }
  }, [parsed.query, parsed.options.fileList]);

  const refreshIndex = () => {
    const now = new Date();
    const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    setIndexState((prev) => ({
      ...prev,
      lastIndexed: stamp,
      totalFiles: prev.totalFiles + 42,
      totalFolders: prev.totalFolders + 8,
    }));
  };

  return (
    <section className="search-console">
      <div className="search-console__header">
        <div>
          <h3>Everything Command Line Search</h3>
          <p>Query the indexed .db catalog using native Everything-style switches.</p>
        </div>
        <button type="button" className="refresh-button" onClick={refreshIndex}>
          Refresh Index
        </button>
      </div>

      <div className="search-console__meta">
        <div>
          <span className="meta-label">DB</span>
          <span className="meta-value">{dbInfo.path}\\{dbInfo.name}</span>
        </div>
        <div>
          <span className="meta-label">Version</span>
          <span className="meta-value">{dbInfo.version}</span>
        </div>
        <div>
          <span className="meta-label">Indexed</span>
          <span className="meta-value">{indexState.lastIndexed}</span>
        </div>
        <div>
          <span className="meta-label">Files</span>
          <span className="meta-value">{indexState.totalFiles.toLocaleString()}</span>
        </div>
        <div>
          <span className="meta-label">Folders</span>
          <span className="meta-value">{indexState.totalFolders.toLocaleString()}</span>
        </div>
      </div>

      <div className="command-bar">
        <div className="command-label">Command Line</div>
        <input
          className="command-input"
          value={command}
          onChange={(event) => setCommand(event.target.value)}
          placeholder='-search "report" -matchpath -sort modified'
        />
        <div className="command-hints">
          <span>Tokens: {parsed.rawTokens.length}</span>
          <span>Query: {parsed.query || '—'}</span>
          <span>Flags: {Object.values(parsed.options).filter(Boolean).length}</span>
        </div>
      </div>

      {parsed.errors.length > 0 && (
        <div className="command-errors">
          {parsed.errors.map((error) => (
            <div key={error}>⚠️ {error}</div>
          ))}
        </div>
      )}

      {parsed.showHelp && (
        <div className="help-panel">
          <div className="help-title">Everything CLI Help</div>
          <ul>
            {helpLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      )}

      {!parsed.showHelp && (
        <div className="results-panel">
          <div className="results-header">
            <span>Results: {results.length}</span>
            {parsed.options.fileList && (
              <span className="results-tag">File list: {parsed.options.fileList}</span>
            )}
          </div>
          <div className="results-table">
            <div className="results-row results-head">
              <span>Name</span>
              <span>Path</span>
              <span>Type</span>
              <span>Size</span>
              <span>Modified</span>
            </div>
            {results.map((record) => (
              <div key={record.id} className="results-row">
                <span className="name">{record.name}</span>
                <span className="path">{record.path}</span>
                <span>{record.type}</span>
                <span>{formatSize(record.sizeKB)}</span>
                <span>{record.modified}</span>
              </div>
            ))}
            {results.length === 0 && (
              <div className="results-empty">No matches. Try -help for full options.</div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
