import React from 'react';
import { Mail, Phone, MapPin, Loader2, AlertCircle } from 'lucide-react';
import { usePaginatedFetch } from '../hooks/useFetch';

const UsersPage = () => {
  const { data: users, loading, loadingMore, error, hasMore, loadMore } = usePaginatedFetch('/public/randomusers', 12);

  if (loading) return <div className="loader-container"><div className="spinner"></div><p>Loading user directory...</p></div>;

  return (
    <div className="animate-in">
      <header className="page-header">
        <h1 className="page-title">User Directory</h1>
        <p className="page-subtitle">A generated collection of random user profiles.</p>
      </header>

      {error && (
        <div className="error-message">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      <div className="grid">
        {users.map(user => (
          <div key={user.id + Math.random()} className="card" style={{ textAlign: 'center' }}>
            <div style={{ position: 'relative', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
              <div style={{ padding: '4px', background: 'linear-gradient(135deg, var(--primary) 0%, #38bdf8 100%)', borderRadius: '50%' }}>
                <img 
                  src={user.picture.large} 
                  alt="" 
                  style={{ width: '96px', height: '96px', borderRadius: '50%', border: '4px solid var(--card-bg)', objectFit: 'cover', display: 'block' }} 
                />
              </div>
            </div>
            <h3 style={{ marginBottom: '0.25rem', fontSize: '1.25rem', fontWeight: 700 }}>{user.name.first} {user.name.last}</h3>
            <p style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '2rem', letterSpacing: '0.025em' }}>@{user.login.username}</p>
            
            <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 'auto', background: 'rgba(0,0,0,0.2)', padding: '1.25rem', borderRadius: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.5rem', borderRadius: '8px' }}>
                  <Mail size={16} style={{ color: 'var(--primary)' }} />
                </div>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', fontWeight: 500 }}>{user.email}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.5rem', borderRadius: '8px' }}>
                  <Phone size={16} style={{ color: 'var(--primary)' }} />
                </div>
                <span style={{ fontWeight: 500 }}>{user.phone}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.5rem', borderRadius: '8px' }}>
                  <MapPin size={16} style={{ color: 'var(--primary)' }} />
                </div>
                <span style={{ fontWeight: 500 }}>{user.location.city}, {user.location.country}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {hasMore && !error && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem', marginBottom: '2rem' }}>
          <button className="btn btn-primary" onClick={loadMore} disabled={loadingMore}>
            {loadingMore ? <><Loader2 className="spinner" style={{width: 18, height: 18, borderTopColor: 'white', borderWidth: 2}} /> Loading...</> : 'Load More Users'}
          </button>
        </div>
      )}
    </div>
  );
};

export default UsersPage;
