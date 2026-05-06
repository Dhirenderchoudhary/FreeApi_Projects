import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { 
  Home, Lock, Video, ShoppingCart, MessageSquare, 
  Smile, Cat, Utensils, Users 
} from 'lucide-react';
import { AuthProvider } from './context/AuthContext';

import HomePage from './pages/HomePage';
import AuthPage from './pages/AuthPage';
import YoutubePage from './pages/YoutubePage';
import ProductsPage from './pages/ProductsPage';
import QuotesPage from './pages/QuotesPage';
import JokesPage from './pages/JokesPage';
import CatsPage from './pages/CatsPage';
import MealsPage from './pages/MealsPage';
import UsersPage from './pages/UsersPage';

const Sidebar = () => {
  const links = [
    { to: '/', icon: <Home size={20} />, label: 'Home' },
    { to: '/auth', icon: <Lock size={20} />, label: 'Auth' },
    { to: '/youtube', icon: <Video size={20} />, label: 'YouTube' },
    { to: '/products', icon: <ShoppingCart size={20} />, label: 'Products' },
    { to: '/quotes', icon: <MessageSquare size={20} />, label: 'Quotes' },
    { to: '/jokes', icon: <Smile size={20} />, label: 'Jokes' },
    { to: '/cats', icon: <Cat size={20} />, label: 'Cats' },
    { to: '/meals', icon: <Utensils size={20} />, label: 'Meals' },
    { to: '/users', icon: <Users size={20} />, label: 'Users' },
  ];

  return (
    <nav className="sidebar">
      <div className="nav-brand">FreeAPI</div>
      <div className="nav-links">
        {links.map((link) => (
          <NavLink 
            key={link.to} 
            to={link.to} 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/youtube" element={<YoutubePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/quotes" element={<QuotesPage />} />
            <Route path="/jokes" element={<JokesPage />} />
            <Route path="/cats" element={<CatsPage />} />
            <Route path="/meals" element={<MealsPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </Router>
    </AuthProvider>
  );
};

export default App;
