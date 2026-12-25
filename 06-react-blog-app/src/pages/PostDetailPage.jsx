import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import StatusMessage from "../components/StatusMessage";

const capitalize = (text) =>
  text ? text.charAt(0).toUpperCase() + text.slice(1) : "";

function PostDetailPage({ posts }) {
  const { id } = useParams();
  const matchedPost = posts.find((post) => String(post.id) === id);
  const isNumericId = /^\d+$/.test(id || "");

  const [remoteState, setRemoteState] = useState({
    id: null,
    post: null,
    error: "",
    notFound: false,
  });

  useEffect(() => {
    if (matchedPost || !isNumericId) return undefined;

    const controller = new AbortController();

    async function fetchSinglePost() {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}`,
          { signal: controller.signal }
        );

        if (response.status === 404) {
          setRemoteState({ id, post: null, error: "", notFound: true });
          return;
        }
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();
        if (!data || !data.id) {
          setRemoteState({ id, post: null, error: "", notFound: true });
          return;
        }

        setRemoteState({
          id,
          post: {
            id: data.id,
            title: capitalize(data.title),
            body: capitalize(data.body),
            author: `Author #${data.userId}`,
            category: "Article",
            isLocal: false,
          },
          error: "",
          notFound: false,
        });
      } catch (err) {
        if (err.name !== "AbortError") {
          setRemoteState({
            id,
            post: null,
            error: err.message || "Could not load this post.",
            notFound: false,
          });
        }
      }
    }

    fetchSinglePost();
    return () => controller.abort();
  }, [id, matchedPost, isNumericId]);

  const activePost =
    matchedPost || (remoteState.id === id ? remoteState.post : null);
  const isFetching = !matchedPost && isNumericId && remoteState.id !== id;
  const fetchError =
    !matchedPost && remoteState.id === id ? remoteState.error : "";
  const isNotFound =
    !matchedPost &&
    (!isNumericId || (remoteState.id === id && remoteState.notFound));

  return (
    <section className="detail-wrapper">
      <Link to="/" className="back-link">
        ← Back to all posts
      </Link>

      {isFetching && (
        <StatusMessage
          type="loading"
          title="Loading post..."
          message={`Fetching post #${id} from the API.`}
        />
      )}

      {!isFetching && fetchError && (
        <StatusMessage
          type="error"
          title="Could not load post"
          message={fetchError}
        />
      )}

      {!isFetching && isNotFound && (
        <StatusMessage
          type="empty"
          title="Post not found"
          message={`No post exists with ID "${id}".`}
        />
      )}

      {activePost && (
        <article className="detail-card">
          <div className="card-meta">
            <span className="pill">{activePost.category}</span>
            {activePost.isLocal && <span className="pill pill-new">New</span>}
            <span className="detail-id">ID: {activePost.id}</span>
          </div>

          <h1>{activePost.title}</h1>

          <p className="detail-byline">
            By <strong>{activePost.author}</strong>
            {activePost.createdAt ? ` · ${activePost.createdAt}` : ""}
          </p>

          <div className="detail-body">
            {activePost.body.split("\n").map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </article>
      )}
    </section>
  );
}

export default PostDetailPage;
