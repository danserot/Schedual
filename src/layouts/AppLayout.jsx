import { NavLink, Outlet } from "react-router-dom";
import { navItems } from "../data/scheduleData";
import "../styles/AppLayout.css";

function AppLayout() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/" aria-label="My Schedule home">
          <span className="brand-mark">MS</span>
          <span>
            <strong>My Schedule</strong>
            <small>Personal planning workspace</small>
          </span>
        </NavLink>

        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              end={item.path === "/"}
              to={item.path}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button className="primary-action" type="button">
          Add task
        </button>
      </header>

      <Outlet />
    </div>
  );
}

export default AppLayout;
