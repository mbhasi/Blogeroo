import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { createBlog, getBlog, updateBlog } from '../../api/blogs';
import './BlogEditor.css';

export default function BlogEditor() {
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isEdit) return;
    getBlog(id)
      .then((res) => {
        setTitle(res.data.title);
        setContent(res.data.content);
      })
      .catch(() => setError('Could not load this blog.'))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      if (isEdit) {
        await updateBlog(id, { title, content });
        navigate(`/blogs/${id}`);
      } else {
        const res = await createBlog({ title, content });
        navigate(`/blogs/${res.data.id}`);
      }
    } catch (err) {
      setError('Could not save your blog. Please check your input and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="page-loading">Loading…</p>;

  return (
    <div className="editor-page">
      <form className="editor-card" onSubmit={handleSubmit}>
        <h2>{isEdit ? 'Edit Blog' : 'Create a New Blog'}</h2>
        {error && <div className="form-error">{error}</div>}

        <label className="editor-field">
          Title
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
            maxLength={255}
            placeholder="Give your blog a title"
          />
        </label>

        <label className="editor-field">
          Content
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            required
            rows={16}
            placeholder="Write your blog here…"
          />
        </label>

        <div className="editor-actions">
          <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Saving…' : isEdit ? 'Save Changes' : 'Publish'}
          </button>
        </div>
      </form>
    </div>
  );
}
