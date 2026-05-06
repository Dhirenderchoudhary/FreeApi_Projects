import React from 'react';
import { Play, User, Loader2, AlertCircle } from 'lucide-react';
import { usePaginatedFetch } from '../hooks/useFetch';

const YoutubePage = () => {
  const { data: videos, loading, loadingMore, error, hasMore, loadMore } = usePaginatedFetch('/public/youtube/videos');

  if (loading) return <div className="loader-container"><div className="spinner"></div><p>Loading trending videos...</p></div>;

  return (
    <div className="animate-in">
      <header className="page-header">
        <h1 className="page-title">YouTube</h1>
        <p className="page-subtitle">Trending videos from FreeAPI YouTube collection.</p>
      </header>

      {error && (
        <div className="error-message">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      <div className="grid">
        {videos.map(video => (
          <a 
            key={video.items.id + Math.random()} 
            href={`https://www.youtube.com/watch?v=${video.items.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="card" 
            style={{ padding: 0, overflow: 'hidden', textDecoration: 'none', color: 'inherit' }}
          >
            <div style={{ position: 'relative' }}>
              <img src={video.items.snippet.thumbnails.high.url} alt="" style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', display: 'block' }} />
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'rgba(0,0,0,0.6)', borderRadius: '50%', padding: '0.75rem', color: 'white', backdropFilter: 'blur(4px)' }}>
                <Play size={24} fill="white" />
              </div>
            </div>
            <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.75rem', WebkitLineClamp: 2, display: '-webkit-box', WebkitBoxOrient: 'vertical', overflow: 'hidden', fontWeight: 600 }}>
                {video.items.snippet.title}
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: 'auto' }}>
                <User size={14} />
                <span>{video.items.snippet.channelTitle}</span>
              </div>
            </div>
          </a>
        ))}
      </div>

      {hasMore && !error && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem', marginBottom: '2rem' }}>
          <button className="btn btn-primary" onClick={loadMore} disabled={loadingMore}>
            {loadingMore ? <><Loader2 className="spinner" style={{width: 18, height: 18, borderTopColor: 'white', borderWidth: 2}} /> Loading...</> : 'Load More Videos'}
          </button>
        </div>
      )}
    </div>
  );
};

export default YoutubePage;
