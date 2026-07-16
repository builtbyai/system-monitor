
import { FileRecord } from './data';

export type SearchOptions = {
  caseSensitive: boolean;
  matchPath: boolean;
  regex: boolean;
  wholeWord: boolean;
  namePart: boolean;
  sortBy: 'name' | 'size' | 'modified' | 'type' | 'path';
  sortDir: 'asc' | 'desc';
  pathFilter?: string;
  parentFilter?: string;
  parentPath?: string;
  fileList?: string;
};

export type ParsedCommand = {
  query: string;
  options: SearchOptions;
  showHelp: boolean;
  errors: string[];
  rawTokens: string[];
};

export const defaultOptions: SearchOptions = {
  caseSensitive: false,
  matchPath: false,
  regex: false,
  wholeWord: false,
  namePart: false,
  sortBy: 'name',
  sortDir: 'asc',
};

const tokenRegex = /"([^"]*)"|'([^']*)'|(\S+)/g;

export const tokenizeCommand = (command: string) => {
  const tokens: string[] = [];
  let match;
  while ((match = tokenRegex.exec(command)) !== null) {
    tokens.push(match[1] || match[2] || match[3]);
  }
  return tokens;
};

const normalize = (value: string, caseSensitive: boolean) =>
  caseSensitive ? value : value.toLowerCase();

export const parseCommand = (command: string): ParsedCommand => {
  const tokens = tokenizeCommand(command);
  const options: SearchOptions = { ...defaultOptions };
  const errors: string[] = [];
  let query = '';
  let showHelp = false;

  const nextValue = (index: number) => tokens[index + 1];

  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (token.startsWith('-')) {
      switch (token) {
        case '-?':
        case '-h':
        case '-help':
          showHelp = true;
          break;
        case '-case':
          options.caseSensitive = true;
          break;
        case '-nocase':
          options.caseSensitive = false;
          break;
        case '-matchpath':
          options.matchPath = true;
          break;
        case '-nomatchpath':
          options.matchPath = false;
          break;
        case '-regex':
          options.regex = true;
          break;
        case '-noregex':
          options.regex = false;
          break;
        case '-wholeword':
        case '-ww':
          options.wholeWord = true;
          break;
        case '-nowholeword':
        case '-noww':
          options.wholeWord = false;
          break;
        case '-name-part':
          options.namePart = true;
          break;
        case '-filename':
        case '-search':
        case '-s':
          query = nextValue(i) || '';
          i += 1;
          break;
        case '-path':
        case '-p':
          options.pathFilter = nextValue(i) || '';
          i += 1;
          break;
        case '-parent':
          options.parentFilter = nextValue(i) || '';
          i += 1;
          break;
        case '-parentpath':
          options.parentPath = nextValue(i) || '';
          i += 1;
          break;
        case '-filelist':
          options.fileList = nextValue(i) || '';
          i += 1;
          break;
        case '-sort':
          {
            const value = nextValue(i);
            if (value && ['name', 'size', 'modified', 'type', 'path'].includes(value)) {
              options.sortBy = value as SearchOptions['sortBy'];
              i += 1;
            } else {
              errors.push('Invalid sort field. Use name, size, modified, type, or path.');
            }
          }
          break;
        case '-sort-ascending':
          options.sortDir = 'asc';
          break;
        case '-sort-descending':
          options.sortDir = 'desc';
          break;
        default:
          break;
      }
    } else if (!query) {
      query = token;
    } else {
      query = `${query} ${token}`;
    }
  }

  return { query, options, showHelp, errors, rawTokens: tokens };
};

const matchesQuery = (record: FileRecord, query: string, options: SearchOptions) => {
  if (!query) return true;
  const name = normalize(record.name, options.caseSensitive);
  const path = normalize(`${record.path}\\${record.name}`, options.caseSensitive);
  const target = options.matchPath ? path : name;
  const needle = normalize(query, options.caseSensitive);

  if (options.regex) {
    try {
      const regex = new RegExp(query, options.caseSensitive ? '' : 'i');
      return regex.test(target);
    } catch {
      return false;
    }
  }

  if (options.wholeWord) {
    const boundaryRegex = new RegExp(`\\b${needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, options.caseSensitive ? '' : 'i');
    return boundaryRegex.test(target);
  }

  return target.includes(needle);
};

const matchesNamePart = (record: FileRecord, query: string, options: SearchOptions) => {
  if (!options.namePart || !query) return true;
  const baseName = record.name.split('.')[0];
  return normalize(baseName, options.caseSensitive).includes(normalize(query, options.caseSensitive));
};

export const searchIndex = (records: FileRecord[], query: string, options: SearchOptions) => {
  return records
    .filter((record) => matchesQuery(record, query, options))
    .filter((record) => matchesNamePart(record, query, options))
    .filter((record) => {
      if (options.pathFilter) {
        return normalize(`${record.path}\\${record.name}`, options.caseSensitive).includes(
          normalize(options.pathFilter, options.caseSensitive)
        );
      }
      return true;
    })
    .filter((record) => {
      if (options.parentFilter) {
        return normalize(record.path, options.caseSensitive).endsWith(
          normalize(options.parentFilter, options.caseSensitive)
        );
      }
      return true;
    })
    .filter((record) => {
      if (options.parentPath) {
        return normalize(record.path, options.caseSensitive).includes(
          normalize(options.parentPath, options.caseSensitive)
        );
      }
      return true;
    })
    .sort((a, b) => {
      const dir = options.sortDir === 'asc' ? 1 : -1;
      switch (options.sortBy) {
        case 'size':
          return (a.sizeKB - b.sizeKB) * dir;
        case 'modified':
          return a.modified.localeCompare(b.modified) * dir;
        case 'type':
          return a.type.localeCompare(b.type) * dir;
        case 'path':
          return `${a.path}\\${a.name}`.localeCompare(`${b.path}\\${b.name}`) * dir;
        default:
          return a.name.localeCompare(b.name) * dir;
      }
    });
};

export const formatSize = (sizeKB: number) => {
  if (sizeKB > 1024 * 1024) return `${(sizeKB / 1024 / 1024).toFixed(2)} GB`;
  if (sizeKB > 1024) return `${(sizeKB / 1024).toFixed(1)} MB`;
  return `${sizeKB} KB`;
};
