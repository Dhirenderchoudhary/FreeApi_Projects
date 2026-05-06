import React from 'react';
import { Utensils, ExternalLink, Loader2, AlertCircle } from 'lucide-react';
import { usePaginatedFetch } from '../hooks/useFetch';

const MealsPage = () => {
  const { data: meals, loading, loadingMore, error, hasMore, loadMore } = usePaginatedFetch('/public/meals');

  if (loading) return <div className="loader-container"><div className="spinner"></div><p>Loading delicious recipes...</p></div>;

  return (
    <div className="animate-in">
      <header className="page-header">
        <h1 className="page-title">Recipes</h1>
        <p className="page-subtitle">Delicious dishes from around the world.</p>
      </header>

      {error && (
        <div className="error-message">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      <div className="grid">
        {meals.map(meal => (
          <div key={meal.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <img src={meal.strMealThumb} alt="" style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.75rem', background: 'rgba(234, 179, 8, 0.15)', color: '#facc15', padding: '0.35rem 0.75rem', borderRadius: '8px', fontWeight: 600, letterSpacing: '0.05em' }}>
                  {meal.strCategory}
                </span>
                <span style={{ fontSize: '0.75rem', background: 'rgba(139, 92, 246, 0.15)', color: '#c4b5fd', padding: '0.35rem 0.75rem', borderRadius: '8px', fontWeight: 600, letterSpacing: '0.05em' }}>
                  {meal.strArea}
                </span>
              </div>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 700 }}>{meal.strMeal}</h3>
              <p style={{ fontSize: '0.9375rem', color: 'var(--text-muted)', WebkitLineClamp: 3, display: '-webkit-box', WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '2rem', flexGrow: 1, lineHeight: 1.6 }}>
                {meal.strInstructions}
              </p>
              <a href={meal.strYoutube} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ width: '100%', textDecoration: 'none', marginTop: 'auto' }}>
                <ExternalLink size={18} />
                Watch Tutorial
              </a>
            </div>
          </div>
        ))}
      </div>

      {hasMore && !error && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem', marginBottom: '2rem' }}>
          <button className="btn btn-primary" onClick={loadMore} disabled={loadingMore}>
            {loadingMore ? <><Loader2 className="spinner" style={{width: 18, height: 18, borderTopColor: 'white', borderWidth: 2}} /> Loading...</> : 'Load More Recipes'}
          </button>
        </div>
      )}
    </div>
  );
};

export default MealsPage;
