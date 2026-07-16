
import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import './EverythingSearch.css';
import { persistence } from '../../utils/persistence';

interface FileEntry {
  id: number;
  name: string;
  path: string;
  size: number;
  type: 'file' | 'folder';
  extension: string;
  modified: string;
  created: string;
  attributes: string[];
}

interface SearchOptions {
  caseSensitive: boolean;
  wholeWord: boolean;
  regex: boolean;
  matchPath: boolean;
  diacritics: boolean;
}

interface CommandInfo {
  command: string;
  description: string;
  params?: string;
}

const COMMANDS: CommandInfo[] = [
  { command: 'filename', params: '<filename>', description: 'Search for a file or folder by filename.' },
  { command: '-s', params: '<text>', description: 'Set the search.' },
  { command: '-search', params: '<text>', description: 'Set the search.' },
  { command: '-case', description: 'Enable case matching.' },
  { command: '-nocase', description: 'Disable case matching.' },
  { command: '-regex', description: 'Enable Regex.' },
  { command: '-noregex', description: 'Disable Regex.' },
  { command: '-wholeword', description: 'Enable match whole word.' },
  { command: '-ww', description: 'Enable match whole word.' },
  { command: '-noww', description: 'Disable match whole word.' },
  { command: '-nowholeword', description: 'Disable match whole word.' },
  { command: '-matchpath', description: 'Enable full path matching.' },
  { command: '-nomatchpath', description: 'Disable full path matching.' },
  { command: '-diacritics', description: 'Enable diacritics matching.' },
  { command: '-nodiacritics', description: 'Disable diacritics matching.' },
  { command: '-path', params: '<path>', description: 'Search for a path.' },
  { command: '-p', params: '<path>', description: 'Search for a path.' },
  { command: '-parent', params: '<path>', description: 'Search for files and folders in the specified folder.' },
  { command: '-parentpath', params: '<path>', description: 'Search for the parent of a path.' },
  { command: '-filter', params: '<name>', description: 'Select a search filter.' },
  { command: '-sort', params: '<name>', description: 'Set the sort to the specified name.' },
  { command: '-sort-ascending', description: 'Sort ascending.' },
  { command: '-sort-descending', description: 'Sort descending.' },
  { command: '-details', description: 'Show results in detail view.' },
  { command: '-thumbnails', description: 'Show results in thumbnail view.' },
  { command: '-thumbnail-size', params: '<size>', description: 'Specify the size of thumbnails in pixels.' },
  { command: '-db', params: '<filename>', description: 'The filename of the database.' },
  { command: '-filelist', params: '<filename>', description: 'Open a file list.' },
  { command: '-edit', params: '<filename>', description: 'Open a file list with the file list editor.' },
  { command: '-create-file-list', params: '<filename> <path>', description: 'Create a file list of a path.' },
  { command: '-bookmark', params: '<name>', description: 'Open a bookmark.' },
  { command: '-home', description: 'Open the home search.' },
  { command: '-newwindow', description: 'Create a new search window.' },
  { command: '-nonewwindow', description: 'Show an existing search window.' },
  { command: '-close', description: 'Close the current search window.' },
  { command: '-focus-results', description: 'Focus the result list.' },
  { command: '-focus-top-result', description: 'Focus the top result.' },
  { command: '-focus-bottom-result', description: 'Focus the bottom result.' },
  { command: '-select', params: '<filename>', description: 'Focus and select the specified result.' },
  { command: '-connect', params: '<user:pass@host:port>', description: 'Connect to an ETP server.' },
  { command: '-admin', description: 'Run "Everything" as Administrator.' },
  { command: '-reindex', description: 'Force database rebuild.' },
  { command: '-rescan-all', description: 'Rescan all folder indexes.' },
  { command: '-update', description: 'Save the database to disk.' },
  { command: '-exit', description: 'Exit "Everything".' },
  { command: '-quit', description: 'Exit "Everything".' },
  { command: '-?', description: 'Show this help.' },
  { command: '-h', description: 'Show this help.' },
  { command: '-help', description: 'Show this help.' },
  { command: '-verbose', description: 'Display all debug messages.' },
  { command: '-noverbose', description: 'Display only basic debug messages.' },
  { command: '-debug', description: 'Show the debugging console.' },
  { command: '-console', description: 'Show the debugging console.' },
  { command: '-fullscreen', description: 'Show the search window fullscreen.' },
  { command: '-nofullscreen', description: 'Show the search window in a window.' },
  { command: '-maximized', description: 'Maximize the search window.' },
  { command: '-nomaximized', description: 'Unmaximize the search window.' },
  { command: '-minimized', description: 'Minimize the search window.' },
  { command: '-nominimized', description: 'Unminimize the search window.' },
  { command: '-ontop', description: 'Enable always on top.' },
  { command: '-noontop', description: 'Disable always on top.' },
  { command: '-startup', description: 'Run "Everything" in the background.' },
  { command: '-toggle-window', description: 'Hides the current foreground search window or shows the search window.' },
  { command: '-local', description: 'Load the local database.' },
  { command: '-l', description: 'Load the local database.' },
  { command: '-config', params: '<filename>', description: 'The filename of the ini file.' },
  { command: '-instance', params: '<name>', description: 'The name of the "Everything" instance.' },
  { command: '-language', params: '<langID>', description: 'Set the language to the specified language ID.' },
  { command: '-choose-language', description: 'Show the language selection page.' },
  { command: '-choose-volumes', description: 'Do not automatically index volumes.' },
  { command: '-app-data', description: 'Store data in application data.' },
  { command: '-noapp-data', description: 'Store data in executable location.' },
  { command: '-nodb', description: 'Do not save to or load from the "Everything" database file.' },
  { command: '-read-only', description: 'Loads the database in read-only mode.' },
  { command: '-load-delay', params: '<milliseconds>', description: 'The delay in milliseconds before loading the database.' },
  { command: '-first-instance', description: 'Only run if this is the first instance of "Everything".' },
  { command: '-url', params: '<[es:]search>', description: 'Set the search from an ES: URL.' },
  { command: '-name-part', params: '<filename>', description: 'Search for the name part of a filename.' },
  { command: '-search-file-list', params: '<filename>', description: 'Search the specified text file for a list of file names.' },
  { command: '-copyto', params: '<filename1> <...>', description: 'Show the multi-file renamer with the specified filenames.' },
  { command: '-moveto', params: '<filename1> <...>', description: 'Show the multi-file renamer with the specified filenames.' },
  { command: '-rename', params: '<filename1> <...>', description: 'Show the multi-file renamer with the specified filenames.' },
  { command: '-install', params: '<location>', description: 'Install "Everything" to a new location.' },
  { command: '-uninstall', params: '[path]', description: 'Uninstall "Everything" from the specified path.' },
  { command: '-install-service', description: 'Install and start the "Everything" service.' },
  { command: '-uninstall-service', description: 'Uninstall the "Everything" service.' },
  { command: '-start-service', description: 'Start the "Everything" service.' },
  { command: '-stop-service', description: 'Stop the "Everything" service.' },
  { command: '-install-client-service', description: 'Install the "Everything" client as a service.' },
  { command: '-uninstall-client-service', description: 'Uninstall the "Everything" client service.' },
  { command: '-start-client-service', description: 'Start the "Everything" client service.' },
  { command: '-stop-client-service', description: 'Stop the "Everything" client service.' },
  { command: '-service-pipe-name', params: '<name>', description: 'connect to the service pipe with the specified name.' },
  { command: '-svc', description: 'Run "Everything" as a service.' },
  { command: '-svc-pipe-name', params: '<name>', description: 'Host the pipe server with the specified name.' },
  { command: '-svc-security-descriptor', params: '<sd>', description: 'Host the pipe server with the security descriptor.' },
  { command: '-install-service-pipe-name', params: '<name>', description: 'Use the specified name for the "Everything" service pipe name.' },
  { command: '-install-service-security-descriptor', description: 'Specify the pipe security descriptor.' },
  { command: '-drive-links', description: 'Use C: links for ETP connections.' },
  { command: '-server-share-links', description: 'Use \\\\Server\\C: links for ETP connections.' },
  { command: '-admin-server-share-links', description: 'Use \\\\Server\\C$ links for ETP connections.' },
  { command: '-ftp-links', description: 'Use ftp://host/C: links for ETP connections.' },
  { command: '-create-usn-journal', params: '<volume> <max-size-bytes> <allocation-delta-bytes>', description: 'Create a USN journal.' },
  { command: '-delete-usn-journal', params: '<volume>', description: 'Delete a USN Journal.' },
  { command: '-enable-run-as-admin', description: 'Enable run as administrator.' },
  { command: '-disable-run-as-admin', description: 'Disable run as administrator.' },
  { command: '-enable-update-notification', description: 'Enable update notification on startup.' },
  { command: '-disable-update-notification', description: 'Disable update notification on startup.' },
  { command: '-debug-log', description: 'Log debugging information to disk' },
  { command: '-install-desktop-shortcut', description: 'Install desktop shortcut.' },
  { command: '-uninstall-desktop-shortcut', description: 'Uninstall desktop shortcut.' },
  { command: '-install-quick-launch-shortcut', description: 'Install Quick Launch shortcut.' },
  { command: '-uninstall-quick-launch-shortcut', description: 'Uninstall Quick Launch shortcut.' },
  { command: '-install-start-menu-shortcuts', description: 'Install "Everything" shortcuts from the Start menu.' },
  { command: '-uninstall-start-menu-shortcuts', description: 'Uninstall "Everything" shortcuts from the Start menu.' },
  { command: '-install-run-on-system-startup', description: 'Install "Everything" from the system startup.' },
  { command: '-uninstall-run-on-system-startup', description: 'Remove "Everything" from the system startup.' },
  { command: '-install-folder-context-menu', description: 'Install folder context menus.' },
  { command: '-uninstall-folder-context-menu', description: 'Uninstall folder context menus.' },
  { command: '-install-efu-association', description: 'Install EFU file association.' },
  { command: '-uninstall-efu-association', description: 'Uninstall EFU file association.' },
  { command: '-install-url-protocol', description: 'Install URL Protocol.' },
  { command: '-uninstall-url-protocol', description: 'Uninstall URL Protocol.' },
  { command: '-install-config', params: '<filename>', description: 'Install the specified ini file.' },
  { command: '-uninstall-user', description: 'Uninstall user files.' },
  { command: '-create-file-list-exclude-files', params: '<list>', description: 'exclude the semicolon delimited wildcard filter for files.' },
  { command: '-create-file-list-exclude-folders', params: '<list>', description: 'exclude the semicolon delimited wildcard filter for folders.' },
  { command: '-create-file-list-include-only-files', params: '<list>', description: 'include only the semicolon delimited wildcard filter for files.' },
];

// Generate mock file database
const generateMockDatabase = (): FileEntry[] => {
  const extensions = ['exe', 'dll', 'txt', 'pdf', 'doc', 'docx', 'xls', 'xlsx', 'jpg', 'png', 'mp3', 'mp4', 'zip', 'rar', 'js', 'ts', 'tsx', 'css', 'html', 'json', 'xml', 'ini', 'cfg', 'log', 'bat', 'cmd', 'ps1', 'py', 'java', 'c', 'cpp', 'h'];
  const folders = [
    'C:\\Windows\\System32',
    'C:\\Windows\\SysWOW64',
    'C:\\Program Files',
    'C:\\Program Files (x86)',
    'C:\\Users\\Admin\\Documents',
    'C:\\Users\\Admin\\Downloads',
    'C:\\Users\\Admin\\Desktop',
    'C:\\Users\\Admin\\Pictures',
    'C:\\Users\\Admin\\AppData\\Local',
    'C:\\Users\\Admin\\AppData\\Roaming',
    'D:\\Projects',
    'D:\\Projects\\React',
    'D:\\Projects\\Node',
    'D:\\Games',
    'D:\\Games\\Steam',
    'E:\\Media\\Movies',
    'E:\\Media\\Music',
    'E:\\Backups',
  ];
  
  const fileNames = [
    'readme', 'config', 'settings', 'data', 'main', 'index', 'app', 'utils', 'helpers',
    'database', 'server', 'client', 'module', 'component', 'service', 'controller',
    'model', 'view', 'test', 'spec', 'setup', 'install', 'update', 'backup',
    'report', 'log', 'output', 'input', 'template', 'style', 'script', 'image',
    'notepad', 'calc', 'cmd', 'explorer', 'chrome', 'firefox', 'discord', 'spotify',
    'steam', 'nvidia', 'amd', 'intel', 'microsoft', 'windows', 'system', 'kernel',
    'driver', 'network', 'audio', 'video', 'graphics', 'process', 'memory', 'disk',
    'Document1', 'Document2', 'Presentation', 'Spreadsheet', 'Budget2025', 'Report_Final',
    'photo_001', 'screenshot', 'wallpaper', 'avatar', 'icon', 'logo', 'banner',
    'song_01', 'track_02', 'album_art', 'playlist', 'movie_hd', 'video_clip',
  ];
  
  const entries: FileEntry[] = [];
  let id = 1;
  
  // Add folders
  folders.forEach(folder => {
    const parts = folder.split('\\');
    entries.push({
      id: id++,
      name: parts[parts.length - 1],
      path: folder,
      size: 0,
      type: 'folder',
      extension: '',
      modified: randomDate(),
      created: randomDate(),
      attributes: ['Directory'],
    });
  });
  
  // Add files
  for (let i = 0; i < 500; i++) {
    const folder = folders[Math.floor(Math.random() * folders.length)];
    const baseName = fileNames[Math.floor(Math.random() * fileNames.length)];
    const ext = extensions[Math.floor(Math.random() * extensions.length)];
    const suffix = Math.random() > 0.7 ? `_${Math.floor(Math.random() * 100)}` : '';
    const name = `${baseName}${suffix}.${ext}`;
    
    entries.push({
      id: id++,
      name,
      path: `${folder}\\${name}`,
      size: Math.floor(Math.random() * 100000000),
      type: 'file',
      extension: ext,
      modified: randomDate(),
      created: randomDate(),
      attributes: Math.random() > 0.9 ? ['Hidden', 'System'] : [],
    });
  }
  
  return entries;
};

const randomDate = (): string => {
  const start = new Date(2020, 0, 1);
  const end = new Date();
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString().replace('T', ' ').slice(0, 19);
};

const formatSize = (bytes: number): string => {
  if (bytes === 0) return '-';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(i > 0 ? 1 : 0)} ${units[i]}`;
};

const getFileIcon = (entry: FileEntry) => {
  if (entry.type === 'folder') {
    return (
      <svg className="file-icon folder" viewBox="0 0 24 24" fill="currentColor">
        <path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/>
      </svg>
    );
  }
  
  const ext = entry.extension.toLowerCase();
  let color = 'var(--text-muted)';
  
  if (['exe', 'msi', 'bat', 'cmd', 'ps1'].includes(ext)) color = 'var(--accent-green)';
  else if (['dll', 'sys', 'drv'].includes(ext)) color = 'var(--accent-purple)';
  else if (['txt', 'doc', 'docx', 'pdf', 'rtf'].includes(ext)) color = 'var(--accent-blue)';
  else if (['xls', 'xlsx', 'csv'].includes(ext)) color = 'var(--accent-green)';
  else if (['jpg', 'jpeg', 'png', 'gif', 'bmp', 'ico', 'svg'].includes(ext)) color = 'var(--accent-cyan)';
  else if (['mp3', 'wav', 'flac', 'aac', 'ogg'].includes(ext)) color = 'var(--accent-purple)';
  else if (['mp4', 'avi', 'mkv', 'mov', 'wmv'].includes(ext)) color = 'var(--accent-red)';
  else if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)) color = 'var(--accent-yellow)';
  else if (['js', 'ts', 'tsx', 'jsx', 'py', 'java', 'c', 'cpp', 'h', 'cs'].includes(ext)) color = 'var(--accent-cyan)';
  else if (['html', 'css', 'scss', 'json', 'xml', 'yaml'].includes(ext)) color = 'var(--accent-yellow)';
  
  return (
    <svg className="file-icon" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
      <polyline points="14,2 14,8 20,8"/>
    </svg>
  );
};

const EverythingSearch: React.FC = () => {
  const [database] = useState<FileEntry[]>(() => generateMockDatabase());
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<FileEntry[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [searchOptions, setSearchOptions] = useState<SearchOptions>({
    caseSensitive: false,
    wholeWord: false,
    regex: false,
    matchPath: false,
    diacritics: false,
  });
  const [viewMode, setViewMode] = useState<'details' | 'thumbnails'>('details');
  const [sortBy, setSortBy] = useState<'name' | 'path' | 'size' | 'modified'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [showCommandHelp, setShowCommandHelp] = useState(false);
  const [commandOutput, setCommandOutput] = useState<string[]>([]);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isSearching, setIsSearching] = useState(false);
  const [searchTime, setSearchTime] = useState(0);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Load search history
  useEffect(() => {
    const loadHistory = async () => {
      const saved = await persistence.getItem('search-history');
      if (saved) {
        try {
          setSearchHistory(JSON.parse(saved));
        } catch {}
      }
    };
    loadHistory();
  }, []);

  // Parse and execute commands
  const parseCommands = useCallback((query: string): { searchTerm: string; options: Partial<SearchOptions>; commands: string[] } => {
    const parts = query.split(/\s+/);
    const options: Partial<SearchOptions> = {};
    const commands: string[] = [];
    const searchTerms: string[] = [];
    
    let i = 0;
    while (i < parts.length) {
      const part = parts[i].toLowerCase();
      
      if (part === '-case') { options.caseSensitive = true; commands.push('Case matching enabled'); }
      else if (part === '-nocase') { options.caseSensitive = false; commands.push('Case matching disabled'); }
      else if (part === '-regex') { options.regex = true; commands.push('Regex enabled'); }
      else if (part === '-noregex') { options.regex = false; commands.push('Regex disabled'); }
      else if (part === '-wholeword' || part === '-ww') { options.wholeWord = true; commands.push('Whole word matching enabled'); }
      else if (part === '-nowholeword' || part === '-noww') { options.wholeWord = false; commands.push('Whole word matching disabled'); }
      else if (part === '-matchpath') { options.matchPath = true; commands.push('Path matching enabled'); }
      else if (part === '-nomatchpath') { options.matchPath = false; commands.push('Path matching disabled'); }
      else if (part === '-diacritics') { options.diacritics = true; commands.push('Diacritics matching enabled'); }
      else if (part === '-nodiacritics') { options.diacritics = false; commands.push('Diacritics matching disabled'); }
      else if (part === '-details') { setViewMode('details'); commands.push('Detail view enabled'); }
      else if (part === '-thumbnails') { setViewMode('thumbnails'); commands.push('Thumbnail view enabled'); }
      else if (part === '-sort-ascending') { setSortOrder('asc'); commands.push('Sort ascending'); }
      else if (part === '-sort-descending') { setSortOrder('desc'); commands.push('Sort descending'); }
      else if (part === '-?' || part === '-h' || part === '-help') { setShowCommandHelp(true); commands.push('Showing help'); }
      else if (part === '-s' || part === '-search') {
        i++;
        if (i < parts.length) searchTerms.push(parts[i]);
      }
      else if (part === '-sort' && i + 1 < parts.length) {
        i++;
        const sortName = parts[i].toLowerCase();
        if (['name', 'path', 'size', 'modified'].includes(sortName)) {
          setSortBy(sortName as any);
          commands.push(`Sort by ${sortName}`);
        }
      }
      else if (part === '-path' || part === '-p') {
        i++;
        if (i < parts.length) {
          options.matchPath = true;
          searchTerms.push(parts[i]);
        }
      }
      else if (part === '-reindex') { commands.push('Database rebuild requested (simulated)'); }
      else if (part === '-update') { commands.push('Database saved to disk (simulated)'); }
      else if (!part.startsWith('-')) {
        searchTerms.push(parts[i]);
      }
      
      i++;
    }
    
    return { searchTerm: searchTerms.join(' '), options, commands };
  }, []);

  // Perform search
  const performSearch = useCallback((query: string) => {
    if (!query.trim()) {
      setResults([]);
      setCommandOutput([]);
      setSearchTime(0);
      return;
    }

    setIsSearching(true);
    const startTime = performance.now();

    const { searchTerm, options, commands } = parseCommands(query);
    
    // Apply parsed options
    setSearchOptions(prev => ({ ...prev, ...options }));
    setCommandOutput(commands);
    
    if (!searchTerm) {
      setResults([]);
      setIsSearching(false);
      setSearchTime(performance.now() - startTime);
      return;
    }

    const mergedOptions = { ...searchOptions, ...options };
    
    let filtered = database.filter(entry => {
      const searchIn = mergedOptions.matchPath ? entry.path : entry.name;
      let searchText = searchIn;
      let searchPattern = searchTerm;
      
      if (!mergedOptions.caseSensitive) {
        searchText = searchText.toLowerCase();
        searchPattern = searchPattern.toLowerCase();
      }
      
      if (mergedOptions.regex) {
        try {
          const regex = new RegExp(searchPattern, mergedOptions.caseSensitive ? '' : 'i');
          return regex.test(searchIn);
        } catch {
          return false;
        }
      }
      
      if (mergedOptions.wholeWord) {
        const words = searchText.split(/[\s\.\-_\\\/]+/);
        return words.some(word => word === searchPattern);
      }
      
      return searchText.includes(searchPattern);
    });

    // Sort results
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'path':
          comparison = a.path.localeCompare(b.path);
          break;
        case 'size':
          comparison = a.size - b.size;
          break;
        case 'modified':
          comparison = a.modified.localeCompare(b.modified);
          break;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    setResults(filtered.slice(0, 1000));
    setSelectedIndex(filtered.length > 0 ? 0 : -1);
    setSearchTime(performance.now() - startTime);
    setIsSearching(false);
  }, [database, searchOptions, sortBy, sortOrder, parseCommands]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      performSearch(searchQuery);
    }, 100);
    return () => clearTimeout(timer);
  }, [searchQuery, performSearch]);

  // Save to history
  const saveToHistory = useCallback(async (query: string) => {
    if (!query.trim()) return;
    const newHistory = [query, ...searchHistory.filter(h => h !== query)].slice(0, 50);
    setSearchHistory(newHistory);
    await persistence.setItem('search-history', JSON.stringify(newHistory));
  }, [searchHistory]);

  // Keyboard navigation
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => Math.min(prev + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (e.target === inputRef.current && historyIndex < searchHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setSearchQuery(searchHistory[newIndex]);
      } else {
        setSelectedIndex(prev => Math.max(prev - 1, 0));
      }
    } else if (e.key === 'Enter') {
      saveToHistory(searchQuery);
      if (selectedIndex >= 0 && results[selectedIndex]) {
        const entry = results[selectedIndex];
        setCommandOutput(prev => [...prev, `Opening: ${entry.path}`]);
      }
    } else if (e.key === 'Escape') {
      setShowCommandHelp(false);
      setHistoryIndex(-1);
    } else if (e.key === 'F1') {
      e.preventDefault();
      setShowCommandHelp(prev => !prev);
    }
  }, [results, selectedIndex, searchQuery, saveToHistory, historyIndex, searchHistory]);

  // Scroll selected into view
  useEffect(() => {
    if (selectedIndex >= 0 && resultsRef.current) {
      const selected = resultsRef.current.children[selectedIndex] as HTMLElement;
      if (selected) {
        selected.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }
  }, [selectedIndex]);

  const toggleOption = (option: keyof SearchOptions) => {
    setSearchOptions(prev => ({ ...prev, [option]: !prev[option] }));
  };

  const filteredCommands = useMemo(() => {
    if (!searchQuery.startsWith('-')) return [];
    const query = searchQuery.toLowerCase();
    return COMMANDS.filter(cmd => 
      cmd.command.toLowerCase().includes(query) ||
      cmd.description.toLowerCase().includes(query)
    ).slice(0, 10);
  }, [searchQuery]);

  return (
    <div className="everything-search">
      <div className="everything-header">
        <div className="search-box-container">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className="everything-input"
            placeholder="Search files... (Use -help for commands)"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setHistoryIndex(-1);
            }}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          {searchQuery && (
            <button className="clear-btn" onClick={() => setSearchQuery('')}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          )}
          <button 
            className="help-btn" 
            onClick={() => setShowCommandHelp(!showCommandHelp)}
            title="Command Reference (F1)"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01" />
            </svg>
          </button>
        </div>

        <div className="search-options">
          <button 
            className={`option-btn ${searchOptions.caseSensitive ? 'active' : ''}`}
            onClick={() => toggleOption('caseSensitive')}
            title="Case Sensitive (-case)"
          >
            Aa
          </button>
          <button 
            className={`option-btn ${searchOptions.wholeWord ? 'active' : ''}`}
            onClick={() => toggleOption('wholeWord')}
            title="Whole Word (-ww)"
          >
            W
          </button>
          <button 
            className={`option-btn ${searchOptions.regex ? 'active' : ''}`}
            onClick={() => toggleOption('regex')}
            title="Regex (-regex)"
          >
            .*
          </button>
          <button 
            className={`option-btn ${searchOptions.matchPath ? 'active' : ''}`}
            onClick={() => toggleOption('matchPath')}
            title="Match Path (-matchpath)"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" />
            </svg>
          </button>
          
          <div className="option-divider"></div>
          
          <button 
            className={`option-btn ${viewMode === 'details' ? 'active' : ''}`}
            onClick={() => setViewMode('details')}
            title="Detail View (-details)"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="8" y1="6" x2="21" y2="6" />
              <line x1="8" y1="12" x2="21" y2="12" />
              <line x1="8" y1="18" x2="21" y2="18" />
              <line x1="3" y1="6" x2="3.01" y2="6" />
              <line x1="3" y1="12" x2="3.01" y2="12" />
              <line x1="3" y1="18" x2="3.01" y2="18" />
            </svg>
          </button>
          <button 
            className={`option-btn ${viewMode === 'thumbnails' ? 'active' : ''}`}
            onClick={() => setViewMode('thumbnails')}
            title="Thumbnail View (-thumbnails)"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
          </button>
          
          <div className="option-divider"></div>
          
          <select 
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
          >
            <option value="name">Name</option>
            <option value="path">Path</option>
            <option value="size">Size</option>
            <option value="modified">Modified</option>
          </select>
          
          <button 
            className={`option-btn ${sortOrder === 'asc' ? '' : 'active'}`}
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            title={sortOrder === 'asc' ? 'Sort Ascending' : 'Sort Descending'}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" 
              style={{ transform: sortOrder === 'desc' ? 'rotate(180deg)' : 'none' }}>
              <path d="M12 5v14M5 12l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Command suggestions */}
      {filteredCommands.length > 0 && (
        <div className="command-suggestions">
          {filteredCommands.map((cmd, i) => (
            <div 
              key={cmd.command}
              className="suggestion-item"
              onClick={() => setSearchQuery(cmd.command + ' ')}
            >
              <span className="suggestion-cmd">{cmd.command}</span>
              {cmd.params && <span className="suggestion-params">{cmd.params}</span>}
              <span className="suggestion-desc">{cmd.description}</span>
            </div>
          ))}
        </div>
      )}

      {/* Command output */}
      {commandOutput.length > 0 && (
        <div className="command-output">
          {commandOutput.map((msg, i) => (
            <div key={i} className="output-line">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="4,17 10,11 4,5" />
                <line x1="12" y1="19" x2="20" y2="19" />
              </svg>
              {msg}
            </div>
          ))}
        </div>
      )}

      {/* Results status */}
      <div className="results-status">
        <span className="results-count">
          {isSearching ? 'Searching...' : `${results.length.toLocaleString()} items`}
          {results.length >= 1000 && ' (showing first 1000)'}
        </span>
        <span className="search-time">{searchTime.toFixed(1)}ms</span>
        <span className="db-size">{database.length.toLocaleString()} files indexed</span>
      </div>

      {/* Results */}
      <div className={`results-container ${viewMode}`} ref={resultsRef}>
        {viewMode === 'details' ? (
          <table className="results-table">
            <thead>
              <tr>
                <th onClick={() => { setSortBy('name'); setSortOrder(sortBy === 'name' && sortOrder === 'asc' ? 'desc' : 'asc'); }}>
                  Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => { setSortBy('path'); setSortOrder(sortBy === 'path' && sortOrder === 'asc' ? 'desc' : 'asc'); }}>
                  Path {sortBy === 'path' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => { setSortBy('size'); setSortOrder(sortBy === 'size' && sortOrder === 'asc' ? 'desc' : 'asc'); }}>
                  Size {sortBy === 'size' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => { setSortBy('modified'); setSortOrder(sortBy === 'modified' && sortOrder === 'asc' ? 'desc' : 'asc'); }}>
                  Modified {sortBy === 'modified' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
              </tr>
            </thead>
            <tbody>
              {results.map((entry, index) => (
                <tr 
                  key={entry.id}
                  className={`result-row ${index === selectedIndex ? 'selected' : ''}`}
                  onClick={() => setSelectedIndex(index)}
                  onDoubleClick={() => setCommandOutput(prev => [...prev, `Opening: ${entry.path}`])}
                >
                  <td className="name-cell">
                    {getFileIcon(entry)}
                    <span className="file-name">{entry.name}</span>
                  </td>
                  <td className="path-cell">{entry.path.replace(`\\${entry.name}`, '')}</td>
                  <td className="size-cell">{formatSize(entry.size)}</td>
                  <td className="date-cell">{entry.modified}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="thumbnails-grid">
            {results.map((entry, index) => (
              <div 
                key={entry.id}
                className={`thumbnail-item ${index === selectedIndex ? 'selected' : ''}`}
                onClick={() => setSelectedIndex(index)}
                onDoubleClick={() => setCommandOutput(prev => [...prev, `Opening: ${entry.path}`])}
              >
                <div className="thumbnail-icon">
                  {getFileIcon(entry)}
                </div>
                <span className="thumbnail-name" title={entry.name}>{entry.name}</span>
                <span className="thumbnail-size">{formatSize(entry.size)}</span>
              </div>
            ))}
          </div>
        )}

        {results.length === 0 && searchQuery && !isSearching && (
          <div className="no-results">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
              <path d="M8 8l6 6M14 8l-6 6" />
            </svg>
            <span>No files found matching "{searchQuery}"</span>
            <span className="no-results-hint">Try different keywords or use -help for command options</span>
          </div>
        )}
      </div>

      {/* Command help modal */}
      {showCommandHelp && (
        <div className="help-modal-overlay" onClick={() => setShowCommandHelp(false)}>
          <div className="help-modal" onClick={(e) => e.stopPropagation()}>
            <div className="help-header">
              <h3>Everything Command Reference</h3>
              <button className="close-btn" onClick={() => setShowCommandHelp(false)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="help-content">
              <div className="help-section">
                <h4>Search Options</h4>
                <div className="command-list">
                  {COMMANDS.filter(c => ['-case', '-nocase', '-regex', '-noregex', '-wholeword', '-ww', '-matchpath', '-diacritics'].includes(c.command)).map(cmd => (
                    <div key={cmd.command} className="command-item">
                      <code>{cmd.command}</code>
                      {cmd.params && <span className="params">{cmd.params}</span>}
                      <span>{cmd.description}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="help-section">
                <h4>Search Commands</h4>
                <div className="command-list">
                  {COMMANDS.filter(c => ['-s', '-search', '-path', '-p', '-parent', '-filter', '-filename'].includes(c.command)).map(cmd => (
                    <div key={cmd.command} className="command-item">
                      <code>{cmd.command}</code>
                      {cmd.params && <span className="params">{cmd.params}</span>}
                      <span>{cmd.description}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="help-section">
                <h4>View & Sort</h4>
                <div className="command-list">
                  {COMMANDS.filter(c => ['-details', '-thumbnails', '-sort', '-sort-ascending', '-sort-descending'].includes(c.command)).map(cmd => (
                    <div key={cmd.command} className="command-item">
                      <code>{cmd.command}</code>
                      {cmd.params && <span className="params">{cmd.params}</span>}
                      <span>{cmd.description}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="help-section">
                <h4>Database</h4>
                <div className="command-list">
                  {COMMANDS.filter(c => ['-db', '-reindex', '-update', '-filelist', '-create-file-list'].includes(c.command)).map(cmd => (
                    <div key={cmd.command} className="command-item">
                      <code>{cmd.command}</code>
                      {cmd.params && <span className="params">{cmd.params}</span>}
                      <span>{cmd.description}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="help-section">
                <h4>All Commands</h4>
                <div className="command-list scrollable">
                  {COMMANDS.map(cmd => (
                    <div key={cmd.command} className="command-item">
                      <code>{cmd.command}</code>
                      {cmd.params && <span className="params">{cmd.params}</span>}
                      <span>{cmd.description}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EverythingSearch;
