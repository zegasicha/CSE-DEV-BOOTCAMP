import { Link, NavLink } from "react-router-dom";

const getLinkClass = ({ isActive }) =>
  isActive ? "nav-link active" : "nav-link";

function Navbar() {
  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link to="/" className="brand">
          Dev<span>Blog</span>
        </Link>

        <nav aria-label="Main navigation" className="nav-links">
          <NavLink to="/" end className={getLinkClass}>
            Home
          </NavLink>
          <NavLink to="/new" className={getLinkClass}>
            New Post
          </NavLink>
          <NavLink to="/about" className={getLinkClass}>
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
