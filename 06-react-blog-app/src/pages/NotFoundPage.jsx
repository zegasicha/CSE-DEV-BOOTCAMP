import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="status-box status-empty not-found">
      <span className="not-found-code">404</span>
      <h1>Page not found</h1>
      <p>The page you requested does not exist or may have moved.</p>
      <Link to="/" className="btn-primary">
        Back to Home
      </Link>
    </section>
  );
}

export default NotFoundPage;
