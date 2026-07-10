import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { deleteBlog, getMyBlogs } from '../../api/blogs';
import './Dashboard.css';

export default function Dashboard() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = () => {
    setLoading(true);
    getMyBlogs()
      .then((res) => setBlogs(res.data))
      .finally(() => setLoading(false));
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this blog? This cannot be undone.')) return;
    setDeletingId(id);
    try {
      await deleteBlog(id);
      setBlogs((prev) => prev.filter((blog) => blog.id !== id));
    } catch (err) {
      alert('Could not delete this blog. Please try again.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h2>Your Blogs</h2>
        <button type="button" className="btn btn-create" onClick={() => navigate('/create')}>
          Create +
        </button>
      </div>

      {loading && <p className="page-loading">Loading your blogs…</p>}

      {!loading && blogs.length === 0 && (
        <p className="empty-state">You haven't written any blogs yet. Hit "Create +" to get started.</p>
      )}

      <ul className="blog-list">
        {blogs.map((blog) => (
          <li key={blog.id} className="blog-list-item">
            <div className="blog-list-main">
              <Link to={`/blogs/${blog.id}`} className="blog-list-title">
                {blog.title}
              </Link>
              <span className="blog-list-date">
                {new Date(blog.created_at).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </div>
            <div className="blog-list-actions">
              <button type="button" className="btn btn-small" onClick={() => navigate(`/blogs/${blog.id}/edit`)}>
                Edit
              </button>
              <button
                type="button"
                className="btn btn-small btn-danger"
                disabled={deletingId === blog.id}
                onClick={() => handleDelete(blog.id)}
              >
                {deletingId === blog.id ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
