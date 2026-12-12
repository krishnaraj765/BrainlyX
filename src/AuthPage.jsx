import React, { useState } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || '';

export default function AuthPage({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    childName: '',
    ageGroup: '4-6',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const toggleMode = (loginMode) => {
    setIsLogin(loginMode);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email.trim() || !formData.password.trim()) {
      setError('Please enter both email and password.');
      return;
    }

    if (!isLogin && !formData.childName.trim()) {
      setError("Please enter your little explorer's name.");
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);

    try {
      // Ready for Express + MongoDB backend once VITE_API_URL is set
      if (API_BASE) {
        const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
        const res = await fetch(`${API_BASE}${endpoint}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Authentication failed');
        localStorage.setItem('brainlyx_token', data.token);
        onAuthSuccess(data.user);
        return;
      }

      // Frontend local session fallback until backend is connected
      const users = JSON.parse(localStorage.getItem('brainlyx_users') || '[]');

      if (isLogin) {
        const existing = users.find(
          (u) => u.email.toLowerCase() === formData.email.toLowerCase()
        );
        if (!existing || existing.password !== formData.password) {
          throw new Error('Invalid email or password. Try signing up first!');
        }
        onAuthSuccess({
          childName: existing.childName,
          ageGroup: existing.ageGroup,
          email: existing.email
        });
      } else {
        const exists = users.some(
          (u) => u.email.toLowerCase() === formData.email.toLowerCase()
        );
        if (exists) {
          throw new Error('An account with this email already exists.');
        }
        const newUser = {
          childName: formData.childName.trim(),
          ageGroup: formData.ageGroup,
          email: formData.email.trim().toLowerCase(),
          password: formData.password
        };
        localStorage.setItem('brainlyx_users', JSON.stringify([...users, newUser]));
        onAuthSuccess({
          childName: newUser.childName,
          ageGroup: newUser.ageGroup,
          email: newUser.email
        });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-screen">
      <div className="floating f1">⭐</div>
      <div className="floating f2">🌈</div>
      <div className="floating f3">🎈</div>

      <div className="auth-card">
        <div className="auth-header">
          <div className="logo">
            🧸 Brainly<span>X</span>
          </div>
          <span className="tag auth-tag">
            {isLogin ? '🌟 Welcome Back, Explorer!' : '🚀 Join the Adventure!'}
          </span>
          <h1>{isLogin ? 'Sign In to Play' : 'Create Explorer Account'}</h1>
          <p>
            {isLogin
              ? 'Log in to unlock interactive games, sounds, and challenges.'
              : 'Set up a profile for your little learner in seconds.'}
          </p>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab ${isLogin ? 'active' : ''}`}
            onClick={() => toggleMode(true)}
          >
            Login
          </button>
          <button
            type="button"
            className={`auth-tab ${!isLogin ? 'active' : ''}`}
            onClick={() => toggleMode(false)}
          >
            Sign Up
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <div className="form-group">
                <label htmlFor="childName">🧒 Little Explorer&apos;s Name</label>
                <input
                  id="childName"
                  name="childName"
                  type="text"
                  placeholder="e.g. Aarav"
                  value={formData.childName}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="ageGroup">🎂 Age Group</label>
                <select
                  id="ageGroup"
                  name="ageGroup"
                  value={formData.ageGroup}
                  onChange={handleChange}
                >
                  <option value="2-3">2 – 3 Years (Toddlers)</option>
                  <option value="4-6">4 – 6 Years (Pre-K &amp; Kinder)</option>
                  <option value="7-9">7 – 9 Years (Early Learners)</option>
                </select>
              </div>
            </>
          )}

          <div className="form-group">
            <label htmlFor="email">📧 Parent&apos;s Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="parent@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">🔒 Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Minimum 6 characters"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          {error && <div className="auth-error">⚠️ {error}</div>}

          <button type="submit" className="btn auth-submit" disabled={loading}>
            {loading
              ? 'Loading...'
              : isLogin
              ? "Let's Start Learning! ✨"
              : 'Create Account & Play 🚀'}
          </button>
        </form>
      </div>
    </div>
  );
}