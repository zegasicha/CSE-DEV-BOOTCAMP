import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function Layout() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="app-shell">
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>CSE Dev Bootcamp · Session 4 React Router Blog App</p>
      </footer>
    </div>
  );
}

export default Layout;
