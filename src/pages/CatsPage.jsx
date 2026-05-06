import React from 'react';
import { Cat, RefreshCw, Loader2, AlertCircle } from 'lucide-react';
import { useRandomFetch } from '../hooks/useFetch';

const CatsPage = () => {
  const { data: cat, loading, error, refetch } = useRandomFetch('/public/cats/cat/random');

  return (
    <div className="animate-in">
      <header className="page-header">
        <h1 className="page-title">Random Cats</h1>
        <p className="page-subtitle">Get your daily dose of feline cuteness.</p>
      </header>

      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        {error && (
          <div className="error-message" style={{ marginBottom: '1.5rem' }}>
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        <div className="card" style={{ padding: 0, overflow: 'hidden', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
          {loading ? (
            <div className="loader-container" style={{ flexGrow: 1, minHeight: '400px' }}>
              <div className="spinner"></div>
              <p>Summoning a cat...</p>
            </div>
          ) : cat ? (
            <>
              <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700, fontSize: '1.125rem' }}>
                  <Cat style={{ color: 'var(--primary)' }} />
                  Cat of the moment
                </div>
              </div>
              <img 
                src={cat.image} 
                alt="Random Cat" 
                style={{ width: '100%', height: '400px', objectFit: 'cover' }} 
              />
            </>
          ) : null}
          
          <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.2)' }}>
            <button 
              className="btn btn-primary" 
              onClick={refetch} 
              style={{ width: '100%' }}
              disabled={loading}
            >
              <RefreshCw size={18} className={loading ? 'spinner' : ''} style={loading ? { animation: 'spin 1s linear infinite', border: 'none' } : {}} />
              {loading ? 'Fetching...' : 'Show Another Cat'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CatsPage;
