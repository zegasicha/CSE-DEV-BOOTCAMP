import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PostCard from "../components/PostCard";
import StatusMessage from "../components/StatusMessage";

function HomePage({ posts, loading, error, onRetry }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return posts;

    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        post.body.toLowerCase().includes(query)
    );
  }, [posts, searchTerm]);

  return (
    <section>
      <div className="hero-row">
        <div>
          <span className="eyebrow">Session 4 · Hooks, Routing &amp; Forms</span>
          <h1>Recent Posts</h1>
          <p className="subtitle">
            Read articles from the API, open any post directly, or publish your own.
          </p>
        </div>
        <Link to="/new" className="btn-primary">
          + Write a Post
        </Link>
      </div>

      <div className="search-row">
        <label htmlFor="post-search" className="sr-only">
          Filter posts
        </label>
        <input
          id="post-search"
          type="search"
          className="search-input"
          placeholder="Filter posts by title, author, or topic..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          autoComplete="off"
        />
        {searchTerm && (
          <button
            type="button"
            className="clear-btn"
            onClick={() => setSearchTerm("")}
          >
            Clear
          </button>
        )}
      </div>

      {loading && (
        <StatusMessage
          type="loading"
          title="Loading posts..."
          message="Fetching articles from JSONPlaceholder API."
        />
      )}

      {!loading && error && (
        <StatusMessage
          type="error"
          title="Could not load posts"
          message={error}
          actionLabel="Try again"
          onAction={onRetry}
        />
      )}

      {!loading && !error && filteredPosts.length === 0 && (
        <StatusMessage
          type="empty"
          title={searchTerm ? "No matching posts" : "No posts yet"}
          message={
            searchTerm
              ? `Nothing matched "${searchTerm}". Try another keyword.`
              : "Publish the first post to get started."
          }
          actionLabel={searchTerm ? "Clear search" : undefined}
          onAction={searchTerm ? () => setSearchTerm("") : undefined}
        />
      )}

      {!loading && !error && filteredPosts.length > 0 && (
        <>
          <p className="result-count" aria-live="polite">
            Showing <strong>{filteredPosts.length}</strong> of {posts.length} posts
          </p>
          <div className="posts-grid">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default HomePage;
