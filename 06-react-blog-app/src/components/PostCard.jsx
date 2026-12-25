import { Link } from "react-router-dom";

function PostCard({ post }) {
  const snippet =
    post.body.length > 115 ? `${post.body.slice(0, 115).trim()}...` : post.body;

  return (
    <article className="post-card">
      <div className="card-meta">
        <span className="pill">{post.category}</span>
        {post.isLocal && <span className="pill pill-new">New</span>}
      </div>

      <h2 className="post-title">
        <Link to={`/posts/${post.id}`}>{post.title}</Link>
      </h2>

      <p className="post-excerpt">{snippet}</p>

      <div className="card-footer">
        <span className="post-author">{post.author}</span>
        <Link to={`/posts/${post.id}`} className="read-link">
          Read post →
        </Link>
      </div>
    </article>
  );
}

export default PostCard;
