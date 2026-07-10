import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import { getAuthorPage } from '../../api/blogs';
import Avatar from '../../components/Avatar/Avatar';
import './AuthorPage.css';

export default function AuthorPage() {
  const { username } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    getAuthorPage(username)
      .then((res) => setData(res.data))
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [username]);

  if (loading) return <p className="page-loading">Loading…</p>;
  if (notFound || !data) return <p className="page-loading">This author couldn't be found.</p>;

  return (
    <div className="author-page">
      <div className="author-header">
        <Avatar src={data.author.profile_pic} name={data.author.name} size={72} />
        <div>
          <h1>{data.author.name}</h1>
          <p className="author-username">@{data.author.username}</p>
        </div>
      </div>

      <h2 className="author-section-title">Blogs by {data.author.name}</h2>

      {data.blogs.length === 0 && (
        <p className="empty-state">This author hasn't published any blogs yet.</p>
      )}

      <ul className="blog-list">
        {data.blogs.map((blog) => (
          <li key={blog.id} className="blog-list-item">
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
          </li>
        ))}
      </ul>
    </div>
  );
}
