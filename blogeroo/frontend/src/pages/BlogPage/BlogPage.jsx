import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import { getBlog } from '../../api/blogs';
import Avatar from '../../components/Avatar/Avatar';
import CommentSection from '../../components/CommentSection/CommentSection';
import './BlogPage.css';

export default function BlogPage() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    getBlog(id)
      .then((res) => setBlog(res.data))
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="page-loading">Loading…</p>;
  if (notFound || !blog) return <p className="page-loading">This blog couldn't be found.</p>;

  return (
    <article className="blog-page">
      <h1 className="blog-title">{blog.title}</h1>

      <Link to={`/authors/${blog.author.username}`} className="blog-author">
        <Avatar src={blog.author.profile_pic} name={blog.author.name} size={28} />
        <span>{blog.author.name}</span>
      </Link>

      <p className="blog-date">
        {new Date(blog.created_at).toLocaleDateString(undefined, {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </p>

      <div className="blog-content">
        {blog.content.split('\n').map((paragraph, index) =>
          paragraph.trim() ? <p key={index}>{paragraph}</p> : <br key={index} />
        )}
      </div>

      <CommentSection blogId={blog.id} />
    </article>
  );
}
