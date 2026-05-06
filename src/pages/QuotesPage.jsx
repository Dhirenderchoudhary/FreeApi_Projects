import React from 'react';
import { Quote, Loader2, AlertCircle } from 'lucide-react';
import { usePaginatedFetch } from '../hooks/useFetch';

const QuotesPage = () => {
  const { data: quotes, loading, loadingMore, error, hasMore, loadMore } = usePaginatedFetch('/public/quotes');

  if (loading) return <div className="loader-container"><div className="spinner"></div><p>Loading inspiration...</p></div>;

  return (
    <div className="animate-in">
      <header className="page-header">
        <h1 className="page-title">Quotes</h1>
        <p className="page-subtitle">Inspirational sayings from historical figures.</p>
      </header>

      {error && (
        <div className="error-message">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      <div className="grid">
        {quotes.map(quote => (
          <div key={quote.id + Math.random()} className="card" style={{ borderLeft: '4px solid var(--primary)', position: 'relative', overflow: 'hidden' }}>
            <Quote size={120} style={{ color: 'var(--primary)', position: 'absolute', top: '-20px', left: '-20px', opacity: 0.05, transform: 'rotate(-10deg)' }} />
            <Quote size={28} style={{ color: 'var(--primary)', marginBottom: '1.5rem' }} />
            <p style={{ fontSize: '1.15rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: 1.7, flexGrow: 1, position: 'relative', zIndex: 1 }}>
              "{quote.content}"
            </p>
            <div style={{ textAlign: 'right', fontWeight: 700, color: 'var(--text-main)', marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.5rem' }}>
              <div style={{ width: '30px', height: '2px', background: 'var(--primary)', borderRadius: '2px' }}></div>
              {quote.author}
            </div>
          </div>
        ))}
      </div>

      {hasMore && !error && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem', marginBottom: '2rem' }}>
          <button className="btn btn-primary" onClick={loadMore} disabled={loadingMore}>
            {loadingMore ? <><Loader2 className="spinner" style={{width: 18, height: 18, borderTopColor: 'white', borderWidth: 2}} /> Loading...</> : 'Load More Quotes'}
          </button>
        </div>
      )}
    </div>
  );
};

export default QuotesPage;
