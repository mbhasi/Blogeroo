import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { getBlogs } from '../../api/blogs';
import './SearchBar.css';

// Same component powers both the header's compact search and the home
// page's big hero search -- "variant" only changes sizing via CSS.
export default function SearchBar({ variant = 'header' }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const wrapperRef = useRef(null);
  const debounceRef = useRef(null);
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

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    debounceRef.current = setTimeout(() => {
      getBlogs({ search: trimmed, limit: 8 })
        .then((res) => {
          setResults(res.data);
          setOpen(true);
        })
        .catch(() => setResults([]))
        .finally(() => setLoading(false));
    }, 250);

    return () => clearTimeout(debounceRef.current);
  }, [query]);

  const handleSelect = (blogId) => {
    setOpen(false);
    setQuery('');
    setResults([]);
    navigate(`/blogs/${blogId}`);
  };

  return (
    <div className={`search-bar search-bar--${variant}`} ref={wrapperRef}>
      <svg className="search-bar-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
        <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <input
        type="text"
        className="search-bar-input"
        placeholder="Find anything"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onFocus={() => query.trim() && setOpen(true)}
        aria-label="Search blogs"
      />
      {open && (
        <div className="search-dropdown">
          {loading && <div className="search-dropdown-item search-dropdown-empty">Searching…</div>}
          {!loading && results.length === 0 && (
            <div className="search-dropdown-item search-dropdown-empty">No blogs found.</div>
          )}
          {!loading &&
            results.map((blog) => (
              <button
                key={blog.id}
                type="button"
                className="search-dropdown-item"
                onClick={() => handleSelect(blog.id)}
              >
                <span className="search-result-title">{blog.title}</span>
                <span className="search-result-meta">by {blog.author.name}</span>
              </button>
            ))}
        </div>
      )}
    </div>
  );
}
