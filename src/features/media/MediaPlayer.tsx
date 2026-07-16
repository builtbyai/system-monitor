
import React, { useState, useRef, useEffect, useMemo } from 'react';
import './MediaPlayer.css';

interface VideoItem {
  id: string;
  title: string;
  type: 'local' | 'youtube' | 'external';
  src: string;
  thumbnail?: string;
  duration?: string;
  category: string;
  year?: string;
  rating?: string;
  description?: string;
}

const categories = ['Continue Watching', 'Trending Now', 'Top 10', 'New Releases', 'Action & Adventure', 'Documentaries'];

const sampleVideos: VideoItem[] = [
  { id: '1', title: 'Big Buck Bunny', type: 'local', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', duration: '9:56', category: 'Continue Watching', year: '2024', rating: '98%', description: 'A large and lovable rabbit deals with three bullying rodents.' },
  { id: '2', title: 'Sintel', type: 'local', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4', duration: '5:01', category: 'Top 10', year: '2023', rating: '95%', description: 'A girl named Sintel searches for her pet dragon.' },
  { id: '3', title: 'Tears of Steel', type: 'local', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4', duration: '12:14', category: 'Action & Adventure', year: '2024', rating: '89%', description: 'In an apocalyptic future, a group of soldiers and robots battle.' },
  { id: '4', title: 'Elephant Dream', type: 'local', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', duration: '10:53', category: 'Trending Now', year: '2023', rating: '92%', description: 'The story of two strange characters exploring a cavernous machine.' },
  { id: '5', title: 'For Bigger Blazes', type: 'local', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', duration: '0:15', category: 'New Releases', year: '2024', rating: '85%', description: 'A short action-packed clip featuring intense fire sequences.' },
  { id: '6', title: 'For Bigger Escapes', type: 'local', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', duration: '0:15', category: 'Action & Adventure', year: '2023', rating: '88%', description: 'Thrilling escape sequences in this short film.' },
  { id: '7', title: 'For Bigger Fun', type: 'local', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', duration: '1:00', category: 'Trending Now', year: '2024', rating: '91%', description: 'Fun adventures await in this entertaining short.' },
  { id: '8', title: 'For Bigger Joyrides', type: 'local', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', duration: '0:15', category: 'Top 10', year: '2024', rating: '94%', description: 'High-speed joyrides through stunning landscapes.' },
  { id: '9', title: 'Subaru Outback', type: 'local', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4', duration: '0:14', category: 'Documentaries', year: '2023', rating: '87%', description: 'A documentary showcasing the versatile Subaru Outback.' },
  { id: '10', title: 'Volkswagen GTI Review', type: 'local', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4', duration: '0:27', category: 'Documentaries', year: '2024', rating: '90%', description: 'In-depth review of the Volkswagen GTI performance.' },
  { id: '11', title: 'We Are Going On Bullrun', type: 'local', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4', duration: '0:22', category: 'New Releases', year: '2024', rating: '93%', description: 'The excitement of Bullrun captured in stunning detail.' },
  { id: '12', title: 'What Car Can You Get', type: 'local', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4', duration: '0:33', category: 'Continue Watching', year: '2023', rating: '86%', description: 'Exploring budget car options in this informative video.' },
];

const MediaPlayer: React.FC = () => {
  const [playlist, setPlaylist] = useState<VideoItem[]>(sampleVideos);
  const [currentVideo, setCurrentVideo] = useState<VideoItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [hoveredVideo, setHoveredVideo] = useState<string | null>(null);
  const [featuredVideo, setFeaturedVideo] = useState<VideoItem>(sampleVideos[0]);
  const [urlInput, setUrlInput] = useState('');
  const [recentUrls, setRecentUrls] = useState<string[]>([]);

  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load recent URLs from localStorage
    const saved = localStorage.getItem('recentMediaUrls');
    if (saved) {
      setRecentUrls(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => setCurrentTime(video.currentTime);
    const handleLoadedMetadata = () => setDuration(video.duration);
    const handleEnded = () => {
      setIsPlaying(false);
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('ended', handleEnded);
    };
  }, [currentVideo]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.MouseEvent) => {
    if (!progressRef.current || !videoRef.current) return;
    const rect = progressRef.current.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    videoRef.current.currentTime = percent * duration;
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    setVolume(value);
    if (videoRef.current) {
      videoRef.current.volume = value;
    }
    setIsMuted(value === 0);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const playVideo = (video: VideoItem) => {
    setCurrentVideo(video);
    setShowPlayer(true);
    setIsPlaying(true);
    setTimeout(() => {
      videoRef.current?.play();
    }, 100);
  };

  const closePlayer = () => {
    setShowPlayer(false);
    setIsPlaying(false);
    setCurrentVideo(null);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  // Extract title from URL
  const extractTitleFromUrl = (url: string): string => {
    try {
      const urlObj = new URL(url);
      const pathParts = urlObj.pathname.split('/');
      const filename = pathParts[pathParts.length - 1];
      const decoded = decodeURIComponent(filename);
      const title = decoded.replace(/\.[^.]+$/, '').replace(/[._-]/g, ' ');
      return title || 'External Video';
    } catch {
      return 'External Video';
    }
  };

  // Detect video type from URL
  const detectVideoType = (url: string): 'youtube' | 'external' => {
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      return 'youtube';
    }
    return 'external';
  };

  // Extract YouTube video ID
  const extractYouTubeId = (url: string): string | null => {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
    return match ? match[1] : null;
  };

  // Play URL from input
  const playUrlVideo = () => {
    if (!urlInput.trim()) return;

    const url = urlInput.trim();
    const type = detectVideoType(url);
    const title = extractTitleFromUrl(url);

    // Save to recent URLs
    const newRecentUrls = [url, ...recentUrls.filter(u => u !== url)].slice(0, 10);
    setRecentUrls(newRecentUrls);
    localStorage.setItem('recentMediaUrls', JSON.stringify(newRecentUrls));

    const video: VideoItem = {
      id: `external-${Date.now()}`,
      title,
      type,
      src: type === 'youtube' ? (extractYouTubeId(url) || url) : url,
      category: 'External',
      year: new Date().getFullYear().toString(),
      rating: 'N/A',
      description: 'External video loaded from URL'
    };

    playVideo(video);
  };

  // Open in VLC
  const openInVLC = () => {
    if (currentVideo) {
      window.open(`vlc://${currentVideo.src}`, '_blank');
    } else if (urlInput.trim()) {
      window.open(`vlc://${urlInput.trim()}`, '_blank');
    }
  };

  // Handle key press in URL input
  const handleUrlKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      playUrlVideo();
    }
  };

  const videosByCategory = useMemo(() => {
    const grouped: Record<string, VideoItem[]> = {};
    categories.forEach(cat => {
      grouped[cat] = playlist.filter(v => v.category === cat);
    });
    return grouped;
  }, [playlist]);

  const getVideoThumbnail = (video: VideoItem) => {
    if (video.type === 'youtube') {
      return `https://img.youtube.com/vi/${video.src}/maxresdefault.jpg`;
    }
    // Generate a gradient for local videos
    const gradients = [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    ];
    const index = parseInt(video.id) % gradients.length;
    return gradients[index];
  };

  return (
    <div className="netflix-player">
      {!showPlayer ? (
        <div className="browse-container">
          {/* URL Input Section */}
          <div className="url-input-section">
            <div className="url-input-container">
              <div className="url-input-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
                </svg>
              </div>
              <input
                type="text"
                className="url-input"
                placeholder="Paste video URL (Real-Debrid, YouTube, direct link...)"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onKeyPress={handleUrlKeyPress}
              />
              <button className="url-play-btn" onClick={playUrlVideo} disabled={!urlInput.trim()}>
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                Play
              </button>
              <button className="url-vlc-btn" onClick={openInVLC} title="Open in VLC">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <path d="M8 21h8M12 17v4" />
                </svg>
                VLC
              </button>
            </div>
            {recentUrls.length > 0 && (
              <div className="recent-urls">
                <span className="recent-label">Recent:</span>
                {recentUrls.slice(0, 3).map((url, idx) => (
                  <button
                    key={idx}
                    className="recent-url-btn"
                    onClick={() => setUrlInput(url)}
                    title={url}
                  >
                    {extractTitleFromUrl(url).substring(0, 25)}...
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Hero Section */}
          <div className="hero-section">
            <div className="hero-background" style={{ background: getVideoThumbnail(featuredVideo) }}></div>
            <div className="hero-gradient"></div>
            <div className="hero-content">
              <h1 className="hero-title">{featuredVideo.title}</h1>
              <div className="hero-meta">
                <span className="hero-rating">{featuredVideo.rating} Match</span>
                <span className="hero-year">{featuredVideo.year}</span>
                <span className="hero-duration">{featuredVideo.duration}</span>
              </div>
              <p className="hero-description">{featuredVideo.description}</p>
              <div className="hero-actions">
                <button className="hero-btn play" onClick={() => playVideo(featuredVideo)}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                  Play
                </button>
                <button className="hero-btn info">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4M12 8h.01" />
                  </svg>
                  More Info
                </button>
              </div>
            </div>
          </div>

          {/* Category Rows */}
          <div className="content-rows">
            {categories.map(category => {
              const videos = videosByCategory[category];
              if (!videos || videos.length === 0) return null;

              return (
                <div key={category} className="content-row">
                  <h2 className="row-title">{category}</h2>
                  <div className="row-slider">
                    {videos.map((video, index) => (
                      <div
                        key={video.id}
                        className={`video-card ${hoveredVideo === video.id ? 'hovered' : ''}`}
                        onMouseEnter={() => setHoveredVideo(video.id)}
                        onMouseLeave={() => setHoveredVideo(null)}
                        onClick={() => playVideo(video)}
                        style={{ '--index': index } as any}
                      >
                        <div className="card-thumbnail" style={{ background: getVideoThumbnail(video) }}>
                          {category === 'Top 10' && (
                            <div className="top-rank">{index + 1}</div>
                          )}
                          <div className="card-overlay">
                            <button className="card-play-btn">
                              <svg viewBox="0 0 24 24" fill="currentColor">
                                <polygon points="5 3 19 12 5 21 5 3" />
                              </svg>
                            </button>
                          </div>
                          <div className="card-duration">{video.duration}</div>
                        </div>
                        <div className="card-info">
                          <h3 className="card-title">{video.title}</h3>
                          <div className="card-meta">
                            <span className="card-rating">{video.rating}</span>
                            <span className="card-year">{video.year}</span>
                          </div>
                        </div>
                        {hoveredVideo === video.id && (
                          <div className="card-expanded">
                            <div className="expanded-actions">
                              <button className="expanded-btn play">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                  <polygon points="5 3 19 12 5 21 5 3" />
                                </svg>
                              </button>
                              <button className="expanded-btn">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <path d="M12 5v14M5 12h14" />
                                </svg>
                              </button>
                              <button className="expanded-btn">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3zM7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3" />
                                </svg>
                              </button>
                            </div>
                            <p className="expanded-desc">{video.description}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="fullscreen-player">
          <button className="back-btn" onClick={closePlayer}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Browse
          </button>

          <div className="player-container">
            {currentVideo?.type === 'youtube' ? (
              <iframe
                className="video-iframe"
                src={`https://www.youtube.com/embed/${currentVideo.src}?autoplay=1&enablejsapi=1`}
                title={currentVideo.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                ref={videoRef}
                className="video-element"
                src={currentVideo?.src}
                onClick={togglePlay}
              />
            )}

            {currentVideo?.type !== 'youtube' && (
              <>
                <div className={`center-play ${isPlaying ? 'hidden' : ''}`} onClick={togglePlay}>
                  <div className="center-play-btn">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  </div>
                </div>

                <div className="player-controls">
                  <div className="progress-bar" ref={progressRef} onClick={handleSeek}>
                    <div className="progress-buffered"></div>
                    <div
                      className="progress-played"
                      style={{ width: `${(currentTime / duration) * 100}%` }}
                    />
                    <div
                      className="progress-thumb"
                      style={{ left: `${(currentTime / duration) * 100}%` }}
                    />
                  </div>

                  <div className="controls-row">
                    <div className="controls-left">
                      <button className="control-btn" onClick={togglePlay}>
                        {isPlaying ? (
                          <svg viewBox="0 0 24 24" fill="currentColor">
                            <rect x="6" y="4" width="4" height="16" />
                            <rect x="14" y="4" width="4" height="16" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="5 3 19 12 5 21 5 3" />
                          </svg>
                        )}
                      </button>
                      <button className="control-btn">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polygon points="19 20 9 12 19 4 19 20" />
                          <line x1="5" y1="19" x2="5" y2="5" />
                        </svg>
                      </button>
                      <button className="control-btn">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polygon points="5 4 15 12 5 20 5 4" />
                          <line x1="19" y1="5" x2="19" y2="19" />
                        </svg>
                      </button>

                      <div className="volume-section">
                        <button className="control-btn" onClick={toggleMute}>
                          {isMuted || volume === 0 ? (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                              <line x1="23" y1="9" x2="17" y2="15" />
                              <line x1="17" y1="9" x2="23" y2="15" />
                            </svg>
                          ) : (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                              <path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07" />
                            </svg>
                          )}
                        </button>
                        <input
                          type="range"
                          className="volume-slider"
                          min="0"
                          max="1"
                          step="0.05"
                          value={isMuted ? 0 : volume}
                          onChange={handleVolumeChange}
                        />
                      </div>

                      <span className="time-display">
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </span>
                    </div>

                    <span className="video-title">{currentVideo?.title}</span>

                    <div className="controls-right">
                      <button className="control-btn" onClick={openInVLC} title="Open in VLC">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                          <path d="M8 21h8M12 17v4" />
                        </svg>
                      </button>
                      <button className="control-btn">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="2" y="2" width="20" height="20" rx="5" />
                          <path d="M16 8h-6a2 2 0 00-2 2v4a2 2 0 002 2h6" />
                          <path d="M8 12h4" />
                        </svg>
                      </button>
                      <button
                        className="control-btn"
                        onClick={() => videoRef.current?.requestFullscreen()}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaPlayer;
