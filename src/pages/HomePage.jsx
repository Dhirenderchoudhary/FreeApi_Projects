import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Lock, Video, ShoppingCart, MessageSquare, 
  Smile, Cat, Utensils, Users 
} from 'lucide-react';

const HomePage = () => {
  const projects = [
    { to: '/auth', icon: <Lock />, title: 'Authentication', desc: 'Secure login and registration system.' },
    { to: '/youtube', icon: <Video />, title: 'YouTube', desc: 'Browse trending videos and channels.' },
    { to: '/products', icon: <ShoppingCart />, title: 'Store', desc: 'Product catalog with detailed views.' },
    { to: '/quotes', icon: <MessageSquare />, title: 'Quotes', desc: 'Daily inspiration and famous sayings.' },
    { to: '/jokes', icon: <Smile />, title: 'Jokes', desc: 'Random jokes to brighten your day.' },
    { to: '/cats', icon: <Cat />, title: 'Cats', desc: 'Random cat images and facts.' },
    { to: '/meals', icon: <Utensils />, title: 'Recipes', desc: 'Explore delicious food recipes.' },
    { to: '/users', icon: <Users />, title: 'Directory', desc: 'Management system for user profiles.' },
  ];

  return (
    <div className="animate-in">
      <header className="page-header">
        <h1 className="page-title">Welcome to FreeAPI</h1>
        <p className="page-subtitle">Explore a collection of mini-apps powered by FreeAPI endpoints.</p>
      </header>

      <div className="grid">
        {projects.map((project) => (
          <Link key={project.to} to={project.to} className="card" style={{ textDecoration: 'none' }}>
            <div style={{ color: 'var(--primary)', marginBottom: '1rem' }}>
              {React.cloneElement(project.icon, { size: 32 })}
            </div>
            <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-main)' }}>{project.title}</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{project.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
