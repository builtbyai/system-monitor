
import React, { useState, useMemo } from 'react';
import './EmailClient.css';

interface Email {
  id: string;
  from: string;
  fromEmail: string;
  subject: string;
  preview: string;
  body: string;
  date: string;
  read: boolean;
  starred: boolean;
  important: boolean;
  hasAttachment: boolean;
  labels: string[];
  folder: string;
}

interface Label {
  id: string;
  name: string;
  color: string;
}

const mockLabels: Label[] = [
  { id: 'work', name: 'Work', color: '#3b82f6' },
  { id: 'personal', name: 'Personal', color: '#10b981' },
  { id: 'finance', name: 'Finance', color: '#f59e0b' },
  { id: 'updates', name: 'Updates', color: '#8b5cf6' },
  { id: 'social', name: 'Social', color: '#06b6d4' },
  { id: 'urgent', name: 'Urgent', color: '#ef4444' },
  { id: 'subscriptions', name: 'Subscriptions', color: '#22c55e' },
];

const mockEmails: Email[] = [
  {
    id: '1',
    from: 'Alex Morgan',
    fromEmail: 'alex@example.com',
    subject: '[acme/web-platform] Deploy succeeded',
    preview: '[acme/web-platform] Run...',
    body: `Hi there,

The latest build has been deployed successfully. All tests passed and the application is now live.

Key updates:
- Performance improvements
- Bug fixes for dashboard
- New feature tracking

Let me know if you have any questions.

Best,
Alex`,
    date: 'Jan 12',
    read: false,
    starred: false,
    important: true,
    hasAttachment: false,
    labels: ['work'],
    folder: 'inbox'
  },
  {
    id: '2',
    from: 'G2A.COM',
    fromEmail: 'noreply@g2a.com',
    subject: 'Please rate G2A.COM',
    preview: 'Please rate G2A.COM',
    body: `Dear Customer,

Thank you for your recent purchase! We hope you enjoyed your shopping experience with us.

Would you mind taking a moment to rate your experience?

Thank you for being a valued customer!

The G2A Team`,
    date: 'Jan 12',
    read: true,
    starred: false,
    important: false,
    hasAttachment: false,
    labels: ['subscriptions'],
    folder: 'inbox'
  },
  {
    id: '3',
    from: 'Hilton Grand Vacations',
    fromEmail: 'offers@hilton.com',
    subject: '🎁 The Time Is N-O-W: 25,000 Hilton ...',
    preview: 'Get BOTH After Your Getaway From Just $19...',
    body: `Exclusive Offer Just For You!

🎁 Earn 25,000 Hilton Honors Points
✨ Plus a $200 Resort Credit
🏖️ Starting from just $199

Book your dream vacation today and unlock incredible rewards.

Limited time offer - Don't miss out!

Hilton Grand Vacations`,
    date: 'Jan 12',
    read: false,
    starred: true,
    important: false,
    hasAttachment: false,
    labels: ['personal'],
    folder: 'inbox'
  },
  {
    id: '4',
    from: 'adidas',
    fromEmail: 'newsletter@adidas.com',
    subject: 'Miami is made for this',
    preview: 'The stage is set, and Miami came to play. Th...',
    body: `MIAMI IS MADE FOR THIS

The stage is set, and Miami came to play.

Shop the latest collection featuring:
- Ultraboost Running Shoes
- Miami Vice Collection
- Limited Edition Apparel

Free shipping on orders over $50.

Shop now at adidas.com`,
    date: 'Jan 12',
    read: true,
    starred: false,
    important: false,
    hasAttachment: false,
    labels: ['subscriptions'],
    folder: 'inbox'
  },
  {
    id: '5',
    from: 'Jordan Lee (via Google Drive)',
    fromEmail: 'drive-shares@google.com',
    subject: 'Item shared with you: "Project_Plan...',
    preview: "I've shared an item with you: Project Plan...",
    body: `Jordan Lee shared a file with you

📄 Project_Plan.docx

"Here's the project plan we discussed. Let me know your thoughts!"

Open in Google Drive to view and edit.

Google Drive Team`,
    date: 'Jan 12',
    read: true,
    starred: false,
    important: false,
    hasAttachment: true,
    labels: ['work'],
    folder: 'inbox'
  },
  {
    id: '6',
    from: 'Alex Morgan',
    fromEmail: 'alex@example.com',
    subject: '[acme/web-platform] CI Pipeline...',
    preview: '[acme/web-platform] CI P...',
    body: `CI Pipeline Update

The continuous integration pipeline has completed:

✅ Unit Tests: Passed
✅ Integration Tests: Passed
✅ Build: Successful
✅ Deployment: Complete

All systems are operational.

Best,
Alex`,
    date: 'Jan 12',
    read: true,
    starred: false,
    important: false,
    hasAttachment: false,
    labels: ['work'],
    folder: 'inbox'
  },
  {
    id: '7',
    from: 'Alex Morgan',
    fromEmail: 'alex@example.com',
    subject: '[acme/web-platform] Security update...',
    preview: '[acme/web-platform] Sec...',
    body: `Security Update Required

We've detected that some dependencies need to be updated for security reasons:

⚠️ lodash: Update to v4.17.21
⚠️ axios: Update to v1.6.0

Please review and merge the security PR.

Thanks,
Alex`,
    date: 'Jan 12',
    read: true,
    starred: false,
    important: false,
    hasAttachment: false,
    labels: ['work', 'urgent'],
    folder: 'inbox'
  },
  {
    id: '8',
    from: 'Wyze',
    fromEmail: 'support@wyze.com',
    subject: 'Wyze Skill is now linked to your Amaz...',
    preview: 'Hello, Alex Your Amazon account has been li...',
    body: `Hello Alex,

Your Amazon account has been successfully linked to Wyze!

You can now:
- Control your Wyze devices with Alexa
- Create voice routines
- Check device status hands-free

Get started by saying "Alexa, discover my devices"

The Wyze Team`,
    date: 'Jan 12',
    read: true,
    starred: false,
    important: false,
    hasAttachment: false,
    labels: ['updates'],
    folder: 'inbox'
  },
  {
    id: '9',
    from: 'GitHub',
    fromEmail: 'noreply@github.com',
    subject: '[GitHub] Your security alert',
    preview: 'We found a potential security vulnerability...',
    body: `Security Alert

We found a potential security vulnerability in one of your repositories.

Repository: web-platform
Severity: High
Package: node-fetch

Please update to the latest version as soon as possible.

GitHub Security Team`,
    date: 'Jan 11',
    read: false,
    starred: true,
    important: true,
    hasAttachment: false,
    labels: ['work', 'urgent'],
    folder: 'inbox'
  },
  {
    id: '10',
    from: 'Netflix',
    fromEmail: 'info@netflix.com',
    subject: 'New arrivals this week',
    preview: 'Check out what\'s new on Netflix this week...',
    body: `What's New This Week

🎬 New Movies:
- The Action Hero
- Comedy Night
- Drama Series Finale

📺 New Series:
- Mystery Show Season 2
- Sci-Fi Adventure
- Documentary Special

Watch now on Netflix!`,
    date: 'Jan 11',
    read: true,
    starred: false,
    important: false,
    hasAttachment: false,
    labels: ['subscriptions'],
    folder: 'inbox'
  },
  {
    id: '11',
    from: 'Bank of America',
    fromEmail: 'alerts@bankofamerica.com',
    subject: 'Your statement is ready',
    preview: 'Your monthly statement for account ending...',
    body: `Your Statement is Ready

Your monthly statement for account ending in 4532 is now available.

Statement Period: December 1 - December 31, 2025
Available Balance: $12,456.78

Log in to view your full statement and transaction history.

Bank of America`,
    date: 'Jan 10',
    read: true,
    starred: false,
    important: false,
    hasAttachment: true,
    labels: ['finance'],
    folder: 'inbox'
  },
  {
    id: '12',
    from: 'LinkedIn',
    fromEmail: 'messages@linkedin.com',
    subject: '5 people viewed your profile',
    preview: 'See who\'s looking at your profile this week...',
    body: `Your Weekly Profile Views

5 people viewed your profile this week!

Top viewers:
- Recruiter at Tech Company
- Software Engineer at Startup
- Product Manager at Enterprise Co

Boost your visibility with LinkedIn Premium.

LinkedIn Team`,
    date: 'Jan 10',
    read: true,
    starred: false,
    important: false,
    hasAttachment: false,
    labels: ['social'],
    folder: 'inbox'
  }
];

const folders = [
  { id: 'inbox', name: 'Inbox', icon: '📥', count: 36 },
  { id: 'starred', name: 'Starred', icon: '⭐', count: 0 },
  { id: 'favorites', name: 'Favorites', icon: '❤️', count: 0 },
  { id: 'important', name: 'Important', icon: '🏷️', count: 0 },
  { id: 'sent', name: 'Sent', icon: '📤', count: 0 },
  { id: 'drafts', name: 'Drafts', icon: '📝', count: 0 },
  { id: 'archive', name: 'Archive', icon: '📦', count: 0 },
  { id: 'spam', name: 'Spam', icon: '🚫', count: 0 },
  { id: 'trash', name: 'Trash', icon: '🗑️', count: 0 },
];

const EmailClient: React.FC = () => {
  const [emails, setEmails] = useState<Email[]>(mockEmails);
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [activeFolder, setActiveFolder] = useState('inbox');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEmails, setSelectedEmails] = useState<Set<string>>(new Set());
  const [showCompose, setShowCompose] = useState(false);
  const [composeData, setComposeData] = useState({ to: '', subject: '', body: '' });

  const filteredEmails = useMemo(() => {
    let result = emails.filter(e => e.folder === activeFolder);
    
    if (activeFolder === 'starred') {
      result = emails.filter(e => e.starred);
    } else if (activeFolder === 'important') {
      result = emails.filter(e => e.important);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(e =>
        e.from.toLowerCase().includes(q) ||
        e.subject.toLowerCase().includes(q) ||
        e.preview.toLowerCase().includes(q)
      );
    }

    return result;
  }, [emails, activeFolder, searchQuery]);

  const toggleStar = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setEmails(prev => prev.map(email =>
      email.id === id ? { ...email, starred: !email.starred } : email
    ));
  };

  const toggleImportant = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setEmails(prev => prev.map(email =>
      email.id === id ? { ...email, important: !email.important } : email
    ));
  };

  const markAsRead = (id: string) => {
    setEmails(prev => prev.map(email =>
      email.id === id ? { ...email, read: true } : email
    ));
  };

  const selectEmail = (email: Email) => {
    setSelectedEmail(email);
    markAsRead(email.id);
  };

  const toggleSelectEmail = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const newSelected = new Set(selectedEmails);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedEmails(newSelected);
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getAvatarColor = (name: string) => {
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899'];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const unreadCount = emails.filter(e => !e.read && e.folder === 'inbox').length;

  return (
    <div className="email-client">
      <div className="email-sidebar">
        <div className="email-sidebar-header">
          <div className="email-logo">
            <div className="logo-icon">M</div>
            <div className="logo-text">
              <span className="logo-name">MailFlow</span>
              <span className="logo-sub">Email Suite</span>
            </div>
          </div>
          <button className="collapse-sidebar-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
        </div>

        <button className="compose-btn" onClick={() => setShowCompose(true)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          Compose
        </button>

        <div className="folder-section">
          <span className="section-title">FOLDERS</span>
          {folders.map(folder => (
            <button
              key={folder.id}
              className={`folder-item ${activeFolder === folder.id ? 'active' : ''}`}
              onClick={() => { setActiveFolder(folder.id); setSelectedEmail(null); }}
            >
              <span className="folder-icon">{folder.icon}</span>
              <span className="folder-name">{folder.name}</span>
              {folder.id === 'inbox' && unreadCount > 0 && (
                <span className="folder-count">{unreadCount}</span>
              )}
            </button>
          ))}
        </div>

        <div className="label-section">
          <span className="section-title">LABELS</span>
          {mockLabels.map(label => (
            <button key={label.id} className="label-item">
              <span className="label-dot" style={{ background: label.color }}></span>
              <span className="label-name">{label.name}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-footer-icons">
          <button className="footer-icon-btn" title="Settings">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33" />
            </svg>
          </button>
          <button className="footer-icon-btn" title="Night Mode">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
            </svg>
          </button>
          <button className="footer-icon-btn" title="Help">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01" />
            </svg>
          </button>
        </div>
      </div>

      <div className="email-list-container">
        <div className="email-list-header">
          <h2 className="email-list-title">
            {folders.find(f => f.id === activeFolder)?.name || 'Inbox'}
          </h2>
          <div className="email-list-actions">
            <button className="action-icon-btn" title="Refresh">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M23 4v6h-6M1 20v-6h6" />
                <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
              </svg>
            </button>
            <button className="action-icon-btn" title="Filter">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
              </svg>
            </button>
          </div>
        </div>

        <div className="email-search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search emails..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="email-list">
          {filteredEmails.map(email => (
            <div
              key={email.id}
              className={`email-item ${!email.read ? 'unread' : ''} ${selectedEmail?.id === email.id ? 'selected' : ''}`}
              onClick={() => selectEmail(email)}
            >
              <div className="email-checkbox" onClick={(e) => toggleSelectEmail(email.id, e)}>
                <input
                  type="checkbox"
                  checked={selectedEmails.has(email.id)}
                  onChange={() => {}}
                />
              </div>
              <div
                className="email-avatar"
                style={{ background: getAvatarColor(email.from) }}
              >
                {getInitials(email.from)}
              </div>
              <div className="email-content">
                <div className="email-top-row">
                  <span className="email-from">{email.from}</span>
                  <span className="email-date">{email.date}</span>
                </div>
                <div className="email-subject">{email.subject}</div>
                <div className="email-preview">{email.preview}</div>
              </div>
              <div className="email-actions">
                <button
                  className={`email-action-btn ${email.starred ? 'active' : ''}`}
                  onClick={(e) => toggleStar(email.id, e)}
                  title="Star"
                >
                  {email.starred ? '⭐' : '☆'}
                </button>
                <button
                  className={`email-action-btn ${email.important ? 'active' : ''}`}
                  onClick={(e) => toggleImportant(email.id, e)}
                  title="Important"
                >
                  {email.important ? '❤️' : '♡'}
                </button>
                {email.hasAttachment && (
                  <span className="attachment-icon" title="Has attachment">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
                    </svg>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="email-list-footer">
          {filteredEmails.length} emails
        </div>
      </div>

      <div className="email-detail-container">
        {selectedEmail ? (
          <div className="email-detail">
            <div className="email-detail-header">
              <div className="email-detail-sender">
                <div
                  className="sender-avatar"
                  style={{ background: getAvatarColor(selectedEmail.from) }}
                >
                  {getInitials(selectedEmail.from)}
                </div>
                <div className="sender-info">
                  <span className="sender-name">{selectedEmail.from}</span>
                  <span className="sender-email">{selectedEmail.fromEmail}</span>
                </div>
              </div>
              <div className="email-detail-actions">
                <button className="detail-action-btn" title="Reply">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 17 4 12 9 7" />
                    <path d="M20 18v-2a4 4 0 00-4-4H4" />
                  </svg>
                </button>
                <button className="detail-action-btn" title="Forward">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15 17 20 12 15 7" />
                    <path d="M4 18v-2a4 4 0 014-4h12" />
                  </svg>
                </button>
                <button className="detail-action-btn" title="Archive">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="21 8 21 21 3 21 3 8" />
                    <rect x="1" y="3" width="22" height="5" />
                    <line x1="10" y1="12" x2="14" y2="12" />
                  </svg>
                </button>
                <button className="detail-action-btn" title="Delete">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                  </svg>
                </button>
                <button className="detail-action-btn" title="More">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="1" />
                    <circle cx="19" cy="12" r="1" />
                    <circle cx="5" cy="12" r="1" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="email-detail-subject">
              <h1>{selectedEmail.subject}</h1>
              <span className="email-detail-date">{selectedEmail.date}</span>
            </div>

            <div className="email-detail-labels">
              {selectedEmail.labels.map(labelId => {
                const label = mockLabels.find(l => l.id === labelId);
                return label ? (
                  <span
                    key={label.id}
                    className="email-label"
                    style={{ background: `${label.color}20`, color: label.color, borderColor: label.color }}
                  >
                    {label.name}
                  </span>
                ) : null;
              })}
            </div>

            <div className="email-detail-body">
              {selectedEmail.body.split('\n').map((line, i) => (
                <p key={i}>{line || <br />}</p>
              ))}
            </div>

            <div className="email-reply-box">
              <textarea placeholder="Write your reply..."></textarea>
              <div className="reply-actions">
                <button className="reply-btn primary">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                  Send
                </button>
                <button className="reply-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="email-empty-state">
            <div className="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <h3>Select an email</h3>
            <p>Choose an email from the list to view its contents here</p>
          </div>
        )}
      </div>

      {showCompose && (
        <div className="compose-modal-overlay" onClick={() => setShowCompose(false)}>
          <div className="compose-modal" onClick={(e) => e.stopPropagation()}>
            <div className="compose-header">
              <h3>New Message</h3>
              <button className="close-compose" onClick={() => setShowCompose(false)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="compose-body">
              <div className="compose-field">
                <label>To:</label>
                <input
                  type="email"
                  value={composeData.to}
                  onChange={(e) => setComposeData({ ...composeData, to: e.target.value })}
                  placeholder="recipient@example.com"
                />
              </div>
              <div className="compose-field">
                <label>Subject:</label>
                <input
                  type="text"
                  value={composeData.subject}
                  onChange={(e) => setComposeData({ ...composeData, subject: e.target.value })}
                  placeholder="Enter subject"
                />
              </div>
              <textarea
                className="compose-textarea"
                value={composeData.body}
                onChange={(e) => setComposeData({ ...composeData, body: e.target.value })}
                placeholder="Write your message..."
              ></textarea>
            </div>
            <div className="compose-footer">
              <button className="send-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
                Send
              </button>
              <button className="discard-btn" onClick={() => setShowCompose(false)}>
                Discard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmailClient;
