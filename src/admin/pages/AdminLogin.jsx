import { useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../AdminAuthContext.jsx';
import '../admin.css';

export default function AdminLogin() {
  const { user, loading, login, authError, clearAuthError } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [configError, setConfigError] = useState(null);

  const from = location.state?.from || '/admin';

  useEffect(() => {
    try {
      const hasConfig = import.meta.env.VITE_FIREBASE_API_KEY;
      if (!hasConfig) {
        setConfigError('Firebase is not configured. Add your Firebase keys to the .env file.');
      }
    } catch (err) {
      setConfigError(err.message);
    }
  }, []);

  if (!loading && user) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearAuthError();
    setSubmitting(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch {
      // authError set in context
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <p className="admin-eyebrow">RM Designs</p>
        <h1>Admin sign in</h1>
        <p className="admin-login-lead">Private dashboard for events and expenses.</p>

        {configError ? (
          <p className="admin-alert admin-alert--error">{configError}</p>
        ) : null}

        <form className="admin-form" onSubmit={handleSubmit}>
          <label className="admin-field">
            <span>Email</span>
            <input
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitting || !!configError}
            />
          </label>
          <label className="admin-field">
            <span>Password</span>
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={submitting || !!configError}
            />
          </label>

          {authError ? <p className="admin-alert admin-alert--error">{authError}</p> : null}

          <button
            type="submit"
            className="admin-btn admin-btn--primary admin-btn--block"
            disabled={submitting || !!configError}
          >
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <a href="/" className="admin-link-muted admin-login-back">
          ← Back to website
        </a>
      </div>
    </div>
  );
}
