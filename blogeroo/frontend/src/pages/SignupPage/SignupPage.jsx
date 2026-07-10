import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { signupRequest } from '../../api/auth';
import { useAuth } from '../../context/AuthContext';
import './SignupPage.css';

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '' });
  const [profilePic, setProfilePic] = useState(null);
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleFile = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    setProfilePic(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrors({});
    setSubmitting(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => data.append(key, value));
      if (profilePic) data.append('profile_pic', profilePic);

      const res = await signupRequest(data);
      login(res.data.token, res.data.user);
      navigate('/dashboard');
    } catch (err) {
      setErrors(err.response?.data || { detail: 'Something went wrong. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Create Your Account</h2>
        {errors.detail && <div className="form-error">{errors.detail}</div>}

        <div className="signup-photo-row">
          <label className="signup-photo-picker">
            {preview ? (
              <img src={preview} alt="Profile preview" className="signup-photo-preview" />
            ) : (
              <span className="signup-photo-placeholder">Add photo</span>
            )}
            <input type="file" accept="image/*" onChange={handleFile} hidden />
          </label>
        </div>

        <label className="auth-field">
          Name
          <input name="name" value={form.name} onChange={handleChange} required autoFocus />
        </label>
        {errors.name && <div className="field-error">{errors.name[0]}</div>}

        <label className="auth-field">
          Username
          <input name="username" value={form.username} onChange={handleChange} required />
        </label>
        {errors.username && <div className="field-error">{errors.username[0]}</div>}

        <label className="auth-field">
          Email
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </label>
        {errors.email && <div className="field-error">{errors.email[0]}</div>}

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
        {errors.password && <div className="field-error">{errors.password[0]}</div>}

        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
          {submitting ? 'Creating account…' : 'Sign Up'}
        </button>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </div>
  );
}
