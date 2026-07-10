import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { logoutRequest } from '../../api/auth';
import Avatar from '../Avatar/Avatar';
import { useAuth } from '../../context/AuthContext';
import './ProfileDropdown.css';

export default function ProfileDropdown() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await logoutRequest();
    } catch (err) {
      // Even if the API call fails, clear the local session so the user
      // isn't stuck looking logged in.
    }
    logout();
    setOpen(false);
    navigate('/');
  };

  if (!user) return null;

  return (
    <div
      className="profile-dropdown"
      ref={wrapperRef}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="profile-button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="true"
        aria-expanded={open}
      >
        <Avatar src={user.profile_pic} name={user.name} size={32} />
        <span className="profile-button-name">{user.name}</span>
      </button>

      {open && (
        <div className="profile-menu">
          <Link to="/account" className="profile-menu-item" onClick={() => setOpen(false)}>
            Account
          </Link>
          <button type="button" className="profile-menu-item" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
