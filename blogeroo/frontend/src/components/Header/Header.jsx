import { Link } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';
import ProfileDropdown from '../ProfileDropdown/ProfileDropdown';
import SearchBar from '../SearchBar/SearchBar';
import './Header.css';

export default function Header() {
  const { user, loading } = useAuth();

  return (
    <header className="site-header">
      <Link to="/" className="brand-logo">
        Blogeroo
        <svg className="brand-heart" width="16" height="14" viewBox="0 0 16 14" aria-hidden="true">
          <path
            d="M8 13.5S1 9.36 1 4.7C1 2.4 2.8.9 4.9.9c1.3 0 2.5.65 3.1 1.7.6-1.05 1.8-1.7 3.1-1.7 2.1 0 3.9 1.5 3.9 3.8 0 4.66-7 8.8-7 8.8Z"
            fill="currentColor"
          />
        </svg>
      </Link>

      <div className="header-search">
        <SearchBar variant="header" />
      </div>

      <div className="header-actions">
        {!loading &&
          (user ? (
            <ProfileDropdown />
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost">
                Log In
              </Link>
              <Link to="/signup" className="btn btn-primary">
                Sign Up
              </Link>
            </>
          ))}
      </div>
    </header>
  );
}
