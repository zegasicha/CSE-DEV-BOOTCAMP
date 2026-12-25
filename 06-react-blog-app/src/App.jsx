import { useEffect, useMemo, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import PostDetailPage from "./pages/PostDetailPage";
import NewPostPage from "./pages/NewPostPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";

const STORAGE_KEY = "dev-bootcamp-blog-posts-v1";
const POSTS_API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=12";

const capitalize = (text) =>
  text ? text.charAt(0).toUpperCase() + text.slice(1) : "";

function loadSavedPosts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function App() {
  const [createdPosts, setCreatedPosts] = useState(loadSavedPosts);
  const [apiPosts, setApiPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(createdPosts));
    } catch {
      // Ignore storage quota or restricted browsing mode errors
    }
  }, [createdPosts]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      try {
        const response = await fetch(POSTS_API_URL, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const data = await response.json();
        const formatted = data.map((post) => ({
          id: post.id,
          title: capitalize(post.title),
          body: capitalize(post.body),
          author: `Author #${post.userId}`,
          category: "Article",
          isLocal: false,
        }));
        setApiPosts(formatted);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Could not load posts. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPosts();
    return () => controller.abort();
  }, [reloadKey]);

  const allPosts = useMemo(
    () => [...createdPosts, ...apiPosts],
    [createdPosts, apiPosts]
  );

  const handleRetry = () => {
    setLoading(true);
    setError("");
    setReloadKey((prev) => prev + 1);
  };

  const handleAddPost = ({ title, author, category, body }) => {
    const newPost = {
      id: `custom-${Date.now()}`,
      title,
      author,
      category,
      body,
      createdAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      isLocal: true,
    };
    setCreatedPosts((prev) => [newPost, ...prev]);
  };

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={
            <HomePage
              posts={allPosts}
              loading={loading}
              error={error}
              onRetry={handleRetry}
            />
          }
        />
        <Route path="/posts/:id" element={<PostDetailPage posts={allPosts} />} />
        <Route path="/new" element={<NewPostPage onAddPost={handleAddPost} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
