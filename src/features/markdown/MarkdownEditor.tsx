
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import './MarkdownEditor.css';
import { persistence } from '../../utils/persistence';

interface Document {
  id: string;
  title: string;
  content: string;
  created: string;
  modified: string;
}

const defaultContent = `# Welcome to the Markdown Editor

This is a **full-featured** markdown editor with live preview.

## Features

- 📝 Live preview
- 💾 Auto-save to local storage
- 📁 Multiple documents
- 🎨 Syntax highlighting
- ⌨️ Keyboard shortcuts

## Formatting

You can use **bold**, *italic*, and ~~strikethrough~~ text.

### Code Blocks

\`\`\`javascript
function greet(name) {
  console.log(\`Hello, \${name}!\`);
}
greet('World');
\`\`\`

### Lists

1. First item
2. Second item
3. Third item

- Unordered item
- Another item
  - Nested item

### Blockquote

> This is a blockquote.
> It can span multiple lines.

### Links and Images

[Visit GitHub](https://github.com)

### Tables

| Header 1 | Header 2 | Header 3 |
|----------|----------|----------|
| Cell 1   | Cell 2   | Cell 3   |
| Cell 4   | Cell 5   | Cell 6   |

### Task List

- [x] Completed task
- [ ] Incomplete task
- [ ] Another task

---

Happy writing! 🚀
`;

const MarkdownEditor: React.FC = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  const [content, setContent] = useState(defaultContent);
  const [showPreview, setShowPreview] = useState(true);
  const [splitView, setSplitView] = useState(true);

  const activeDoc = documents.find(d => d.id === activeDocId);

  // Load documents
  useEffect(() => {
    const loadDocs = async () => {
      const saved = await persistence.getItem('markdown-docs');
      if (saved) {
        try {
          const docs = JSON.parse(saved);
          setDocuments(docs);
          if (docs.length > 0) {
            setActiveDocId(docs[0].id);
            setContent(docs[0].content);
          }
        } catch {}
      } else {
        const newDoc: Document = {
          id: Date.now().toString(),
          title: 'Welcome',
          content: defaultContent,
          created: new Date().toISOString(),
          modified: new Date().toISOString(),
        };
        setDocuments([newDoc]);
        setActiveDocId(newDoc.id);
      }
    };
    loadDocs();
  }, []);

  // Save documents
  const saveDocs = useCallback(async (docs: Document[]) => {
    await persistence.setItem('markdown-docs', JSON.stringify(docs));
  }, []);

  // Auto-save content
  useEffect(() => {
    if (!activeDocId) return;
    const timeout = setTimeout(() => {
      setDocuments(prev => {
        const updated = prev.map(d => 
          d.id === activeDocId 
            ? { ...d, content, modified: new Date().toISOString() }
            : d
        );
        saveDocs(updated);
        return updated;
      });
    }, 500);
    return () => clearTimeout(timeout);
  }, [content, activeDocId, saveDocs]);

  const createNewDoc = () => {
    const newDoc: Document = {
      id: Date.now().toString(),
      title: 'Untitled',
      content: '# New Document\n\nStart writing here...',
      created: new Date().toISOString(),
      modified: new Date().toISOString(),
    };
    const updated = [newDoc, ...documents];
    setDocuments(updated);
    setActiveDocId(newDoc.id);
    setContent(newDoc.content);
    saveDocs(updated);
  };

  const deleteDoc = (id: string) => {
    if (documents.length <= 1) return;
    const updated = documents.filter(d => d.id !== id);
    setDocuments(updated);
    if (activeDocId === id) {
      setActiveDocId(updated[0].id);
      setContent(updated[0].content);
    }
    saveDocs(updated);
  };

  const selectDoc = (doc: Document) => {
    setActiveDocId(doc.id);
    setContent(doc.content);
  };

  const renameDoc = (id: string, title: string) => {
    const updated = documents.map(d => 
      d.id === id ? { ...d, title } : d
    );
    setDocuments(updated);
    saveDocs(updated);
  };

  // Simple markdown to HTML converter
  const parseMarkdown = useMemo(() => {
    let html = content;

    // Escape HTML
    html = html.replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // Code blocks
    html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => {
      return `<pre class="code-block ${lang || ''}"><code>${code.trim()}</code></pre>`;
    });

    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');

    // Headers
    html = html.replace(/^######\s+(.*)$/gm, '<h6>$1</h6>');
    html = html.replace(/^#####\s+(.*)$/gm, '<h5>$1</h5>');
    html = html.replace(/^####\s+(.*)$/gm, '<h4>$1</h4>');
    html = html.replace(/^###\s+(.*)$/gm, '<h3>$1</h3>');
    html = html.replace(/^##\s+(.*)$/gm, '<h2>$1</h2>');
    html = html.replace(/^#\s+(.*)$/gm, '<h1>$1</h1>');

    // Bold
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/__([^_]+)__/g, '<strong>$1</strong>');

    // Italic
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    html = html.replace(/_([^_]+)_/g, '<em>$1</em>');

    // Strikethrough
    html = html.replace(/~~([^~]+)~~/g, '<del>$1</del>');

    // Blockquote
    html = html.replace(/^&gt;\s+(.*)$/gm, '<blockquote>$1</blockquote>');

    // Horizontal rule
    html = html.replace(/^---$/gm, '<hr />');

    // Task lists
    html = html.replace(/^-\s+\[x\]\s+(.*)$/gm, '<div class="task-item checked">☑ $1</div>');
    html = html.replace(/^-\s+\[\s*\]\s+(.*)$/gm, '<div class="task-item">☐ $1</div>');

    // Unordered lists
    html = html.replace(/^-\s+(.*)$/gm, '<li class="ul-item">$1</li>');

    // Ordered lists
    html = html.replace(/^\d+\.\s+(.*)$/gm, '<li class="ol-item">$1</li>');

    // Links
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>');

    // Tables
    const tableRegex = /^\|(.+)\|$/gm;
    const rows = html.match(tableRegex);
    if (rows && rows.length >= 2) {
      let tableHtml = '<table class="md-table">';
      rows.forEach((row, idx) => {
        if (row.includes('---')) return;
        const cells = row.split('|').filter(c => c.trim());
        const tag = idx === 0 ? 'th' : 'td';
        tableHtml += '<tr>';
        cells.forEach(cell => {
          tableHtml += `<${tag}>${cell.trim()}</${tag}>`;
        });
        tableHtml += '</tr>';
      });
      tableHtml += '</table>';
      
      let tableMatch = html.match(/(\|.+\|\n?)+/);
      if (tableMatch) {
        html = html.replace(tableMatch[0], tableHtml);
      }
    }

    // Paragraphs
    html = html.split('\n\n').map(para => {
      if (para.startsWith('<') || para.trim() === '') return para;
      return `<p>${para}</p>`;
    }).join('\n');

    // Clean up line breaks
    html = html.replace(/\n/g, '<br />');

    return html;
  }, [content]);

  const insertText = (before: string, after: string = '') => {
    const textarea = document.querySelector('.editor-textarea') as HTMLTextAreaElement;
    if (!textarea) return;
    
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = content.substring(start, end);
    const newContent = content.substring(0, start) + before + selected + after + content.substring(end);
    setContent(newContent);
    
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, start + before.length + selected.length);
    }, 0);
  };

  return (
    <div className="markdown-editor">
      <div className="md-sidebar">
        <div className="md-sidebar-header">
          <h3>Documents</h3>
          <button className="new-doc-btn" onClick={createNewDoc}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
        <div className="doc-list">
          {documents.map(doc => (
            <div 
              key={doc.id}
              className={`doc-item ${activeDocId === doc.id ? 'active' : ''}`}
              onClick={() => selectDoc(doc)}
            >
              <div className="doc-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14,2 14,8 20,8" />
                </svg>
              </div>
              <div className="doc-info">
                <input
                  type="text"
                  className="doc-title-input"
                  value={doc.title}
                  onChange={(e) => renameDoc(doc.id, e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                />
                <span className="doc-date">
                  {new Date(doc.modified).toLocaleDateString()}
                </span>
              </div>
              {documents.length > 1 && (
                <button 
                  className="delete-doc-btn"
                  onClick={(e) => { e.stopPropagation(); deleteDoc(doc.id); }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                  </svg>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="md-main">
        <div className="md-toolbar">
          <div className="toolbar-group">
            <button className="tool-btn" onClick={() => insertText('**', '**')} title="Bold">
              <strong>B</strong>
            </button>
            <button className="tool-btn" onClick={() => insertText('*', '*')} title="Italic">
              <em>I</em>
            </button>
            <button className="tool-btn" onClick={() => insertText('~~', '~~')} title="Strikethrough">
              <del>S</del>
            </button>
          </div>
          <div className="toolbar-group">
            <button className="tool-btn" onClick={() => insertText('# ')} title="Heading 1">
              H1
            </button>
            <button className="tool-btn" onClick={() => insertText('## ')} title="Heading 2">
              H2
            </button>
            <button className="tool-btn" onClick={() => insertText('### ')} title="Heading 3">
              H3
            </button>
          </div>
          <div className="toolbar-group">
            <button className="tool-btn" onClick={() => insertText('- ')} title="List">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="8" y1="6" x2="21" y2="6" />
                <line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" />
                <line x1="3" y1="6" x2="3.01" y2="6" />
                <line x1="3" y1="12" x2="3.01" y2="12" />
                <line x1="3" y1="18" x2="3.01" y2="18" />
              </svg>
            </button>
            <button className="tool-btn" onClick={() => insertText('`', '`')} title="Inline Code">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </button>
            <button className="tool-btn" onClick={() => insertText('```\n', '\n```')} title="Code Block">
              {'</>'}
            </button>
            <button className="tool-btn" onClick={() => insertText('[', '](url)')} title="Link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
              </svg>
            </button>
            <button className="tool-btn" onClick={() => insertText('> ')} title="Quote">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21c0 1 0 1 1 1z" />
              </svg>
            </button>
          </div>
          <div className="toolbar-spacer"></div>
          <div className="toolbar-group">
            <button 
              className={`tool-btn ${splitView ? 'active' : ''}`}
              onClick={() => { setSplitView(true); setShowPreview(true); }}
              title="Split View"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="12" y1="3" x2="12" y2="21" />
              </svg>
            </button>
            <button 
              className={`tool-btn ${!splitView && !showPreview ? 'active' : ''}`}
              onClick={() => { setSplitView(false); setShowPreview(false); }}
              title="Editor Only"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </button>
            <button 
              className={`tool-btn ${!splitView && showPreview ? 'active' : ''}`}
              onClick={() => { setSplitView(false); setShowPreview(true); }}
              title="Preview Only"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
          </div>
        </div>

        <div className={`md-content ${splitView ? 'split' : ''}`}>
          {(splitView || !showPreview) && (
            <div className="editor-pane">
              <textarea
                className="editor-textarea"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Start writing markdown..."
                spellCheck={false}
              />
            </div>
          )}
          {(splitView || showPreview) && (
            <div className="preview-pane">
              <div 
                className="preview-content"
                dangerouslySetInnerHTML={{ __html: parseMarkdown }}
              />
            </div>
          )}
        </div>

        <div className="md-statusbar">
          <span>{content.length} characters</span>
          <span>{content.split(/\s+/).filter(w => w).length} words</span>
          <span>{content.split('\n').length} lines</span>
          <span className="status-saved">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            Auto-saved
          </span>
        </div>
      </div>
    </div>
  );
};

export default MarkdownEditor;
