import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Loader2, User, Mail, Lock, LogOut } from 'lucide-react';

const AuthPage = () => {
  const { user, login, logout, token, loading: authLoading } = useAuth();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ username: '', password: '', email: '' });

  const API = 'https://api.freeapi.app/api/v1/users';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const endpoint = mode === 'login' ? '/login' : '/register';
      const body = mode === 'login' 
        ? { username: formData.username, password: formData.password }
        : { username: formData.username, password: formData.password, email: formData.email, role: 'ADMIN' };

      const res = await fetch(`${API}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Something went wrong');

      if (mode === 'login') {
        login(data.data.accessToken, data.data.user);
      } else {
        setMode('login');
        setError('Registration successful! Please login.');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (user) {
    return (
      <div className="auth-container animate-in">
        <div className="card auth-card">
          <div className="avatar">{user.username[0].toUpperCase()}</div>
          <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Welcome, {user.username}</h2>
          
          <div className="profile-info">
            <div className="info-row">
              <span className="info-label">Username</span>
              <span>{user.username}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Email</span>
              <span>{user.email}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Role</span>
              <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{user.role}</span>
            </div>
          </div>

          <button className="btn btn-danger w-full" onClick={logout} style={{ width: '100%' }}>
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container animate-in">
      <div className="card auth-card">
        <h2 style={{ marginBottom: '0.5rem', textAlign: 'center' }}>
          {mode === 'login' ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="page-subtitle" style={{ textAlign: 'center', marginBottom: '2rem' }}>
          {mode === 'login' ? 'Sign in to access your profile' : 'Join us today to get started'}
        </p>

        {error && (
          <div style={{ 
            padding: '0.75rem', 
            borderRadius: '10px', 
            backgroundColor: error.includes('successful') ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            color: error.includes('successful') ? '#10b981' : '#ef4444',
            marginBottom: '1.5rem',
            fontSize: '0.875rem',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div className="form-group">
              <label className="label">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="email" name="email" className="input" placeholder="name@example.com" required 
                  style={{ paddingLeft: '40px' }}
                  onChange={handleChange}
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label className="label">Username</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" name="username" className="input" placeholder="johndoe" required 
                style={{ paddingLeft: '40px' }}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="password" name="password" className="input" placeholder="••••••••" required 
                style={{ paddingLeft: '40px' }}
                onChange={handleChange}
              />
            </div>
          </div>

          <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
            {loading ? <Loader2 className="spinner" size={18} /> : (mode === 'login' ? 'Sign In' : 'Sign Up')}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
          <button 
            onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer', padding: 0 }}
          >
            {mode === 'login' ? 'Sign Up' : 'Sign In'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
