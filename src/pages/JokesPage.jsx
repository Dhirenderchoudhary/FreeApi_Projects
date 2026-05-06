import React from 'react';
import { Smile, RefreshCw, Loader2, AlertCircle } from 'lucide-react';
import { useRandomFetch } from '../hooks/useFetch';

const JokesPage = () => {
  const { data: joke, loading, error, refetch } = useRandomFetch('/public/randomjokes/joke/random');

  return (
    <div className="animate-in">
      <header className="page-header">
        <h1 className="page-title">Random Jokes</h1>
        <p className="page-subtitle">Lighten up your day with a random joke.</p>
      </header>

      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        {error && (
          <div className="error-message" style={{ marginBottom: '1.5rem' }}>
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        <div className="card" style={{ padding: '2rem', textAlign: 'center', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {loading ? (
            <div className="loader-container" style={{ minHeight: '200px' }}>
              <div className="spinner"></div>
              <p>Thinking of a good one...</p>
            </div>
          ) : joke ? (
            <>
              <Smile size={48} style={{ color: 'var(--primary)', margin: '0 auto 1.5rem', opacity: 0.8 }} />
              <p style={{ fontSize: '1.5rem', lineHeight: 1.6, marginBottom: '2.5rem', fontWeight: 500 }}>
                {joke.content}
              </p>
            </>
          ) : null}
          
          <div style={{ marginTop: 'auto' }}>
            <button 
              className="btn btn-primary" 
              onClick={refetch} 
              disabled={loading}
              style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}
            >
              <RefreshCw size={20} className={loading ? 'spinner' : ''} style={loading ? { animation: 'spin 1s linear infinite', border: 'none' } : {}} />
              {loading ? 'Fetching...' : 'Tell Me Another One'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JokesPage;
