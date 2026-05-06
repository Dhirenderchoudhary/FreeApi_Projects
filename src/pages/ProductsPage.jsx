import React from 'react';
import { Star, Tag, Loader2, AlertCircle } from 'lucide-react';
import { usePaginatedFetch } from '../hooks/useFetch';

const ProductsPage = () => {
  const { data: products, loading, loadingMore, error, hasMore, loadMore } = usePaginatedFetch('/public/randomproducts');

  if (loading) return <div className="loader-container"><div className="spinner"></div><p>Loading premium products...</p></div>;

  return (
    <div className="animate-in">
      <header className="page-header">
        <h1 className="page-title">Store</h1>
        <p className="page-subtitle">Premium product catalog powered by FreeAPI.</p>
      </header>

      {error && (
        <div className="error-message">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      <div className="grid">
        {products.map(product => (
          <div key={product.id + Math.random()} className="card" style={{ textAlign: 'center' }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.5rem' }}>
              <img src={product.thumbnail} alt="" style={{ height: '160px', width: '100%', objectFit: 'contain' }} />
            </div>
            <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{product.category}</span>
              <h3 style={{ margin: '0.5rem 0 1rem', fontSize: '1.25rem' }}>{product.title}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingtop: '1rem', borderTop: '1px solid var(--glass-border)' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>${product.price}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#fbbf24', background: 'rgba(251, 191, 36, 0.1)', padding: '0.35rem 0.75rem', borderRadius: '12px' }}>
                  <Star size={16} fill="#fbbf24" />
                  <span style={{ fontWeight: 700 }}>{product.rating}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {hasMore && !error && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem', marginBottom: '2rem' }}>
          <button className="btn btn-primary" onClick={loadMore} disabled={loadingMore}>
            {loadingMore ? <><Loader2 className="spinner" style={{width: 18, height: 18, borderTopColor: 'white', borderWidth: 2}} /> Loading...</> : 'Load More Products'}
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
