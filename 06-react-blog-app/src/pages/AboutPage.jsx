import { Link } from "react-router-dom";

function AboutPage() {
  return (
    <section className="about-card">
      <span className="eyebrow">About This Project</span>
      <h1>DevBlog — React Router Demo</h1>
      <p>
        Built for <strong>CSE Dev Bootcamp (Session 4)</strong> to demonstrate
        multi-page client-side routing, data fetching with <code>useEffect</code>,
        controlled forms with validation, and responsive CSS—without full page
        reloads.
      </p>

      <h2>Routes Included</h2>
      <ul className="route-list">
        <li>
          <code>/</code> — Loads posts from JSONPlaceholder API with loading,
          error, empty, and search states.
        </li>
        <li>
          <code>/posts/:id</code> — Reads the route parameter via{" "}
          <code>useParams</code> and fetches directly when opened via URL.
        </li>
        <li>
          <code>/new</code> — Controlled form with per-field validation; saves
          new posts locally and navigates home via <code>useNavigate</code>.
        </li>
        <li>
          <code>/about</code> — Project overview and routing guide.
        </li>
        <li>
          <code>*</code> — Catch-all 404 page for unknown routes.
        </li>
      </ul>

      <div className="form-actions">
        <Link to="/" className="btn-primary">
          Browse Posts
        </Link>
        <Link to="/new" className="btn-secondary">
          Write a Post
        </Link>
      </div>
    </section>
  );
}

export default AboutPage;
