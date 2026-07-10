import { useEffect, useState } from 'react';

import { addComment, getComments } from '../../api/blogs';
import { useAuth } from '../../context/AuthContext';
import './CommentSection.css';

export default function CommentSection({ blogId }) {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  const [guestName, setGuestName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    getComments(blogId)
      .then((res) => setComments(res.data))
      .finally(() => setLoading(false));
  }, [blogId]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!text.trim()) return;

    setSubmitting(true);
    setError('');
    try {
      const payload = { text };
      if (!user) payload.commenter_name = guestName.trim() || 'Anonymous';
      const res = await addComment(blogId, payload);
      setComments((prev) => [...prev, res.data]);
      setText('');
    } catch (err) {
      setError('Could not post your comment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="comment-section">
      <h3>Comments ({comments.length})</h3>

      <form className="comment-form" onSubmit={handleSubmit}>
        {!user && (
          <input
            className="comment-name-input"
            placeholder="Your name (optional)"
            value={guestName}
            onChange={(event) => setGuestName(event.target.value)}
            maxLength={150}
          />
        )}
        <textarea
          placeholder="Add a comment…"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={3}
          required
        />
        {error && <div className="field-error">{error}</div>}
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Posting…' : 'Post Comment'}
        </button>
      </form>

      {loading && <p className="empty-state">Loading comments…</p>}
      {!loading && comments.length === 0 && <p className="empty-state">Be the first to comment.</p>}

      <ul className="comment-list">
        {comments.map((comment) => (
          <li key={comment.id} className="comment-item">
            <div className="comment-header">
              <span className="comment-author">{comment.commenter_name}</span>
              <span className="comment-date">
                {new Date(comment.created_at).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </div>
            <p className="comment-text">{comment.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
