import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { loginRequest } from '../../api/auth';
import { useAuth } from '../../context/AuthContext';
import './LoginPage.css';

export default function LoginPage() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await loginRequest(form);
      login(res.data.token, res.data.user);
      navigate('/dashboard');
    } catch (err) {
      const data = err.response?.data;
      setError(data?.non_field_errors?.[0] || 'Invalid username or password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Log In</h2>
        {error && <div className="form-error">{error}</div>}

        <label className="auth-field">
          Username
          <input name="username" value={form.username} onChange={handleChange} required autoFocus />
        </label>

        <label className="auth-field">
          Password
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
          {submitting ? 'Logging in…' : 'Log In'}
        </button>

        <p className="auth-switch">
          New to Blogeroo? <Link to="/signup">Sign up</Link>
        </p>
      </form>
    </div>
  );
}
