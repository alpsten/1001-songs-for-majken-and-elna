import { NavLink } from "react-router-dom"

export default function Nav() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? "nav-link nav-link-active" : "nav-link"

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="nav-shell">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "nav-mark nav-mark-active" : "nav-mark")}
        >
          <span className="nav-mark-text">Home</span>
        </NavLink>
        <div className="nav-links">
          <NavLink to="/songs" className={linkClass}>
            <span className="nav-link-text">Songs</span>
          </NavLink>
          <NavLink to="/artists" className={linkClass}>
            <span className="nav-link-text">Artists</span>
          </NavLink>
          <NavLink to="/explore" className={linkClass}>
            <span className="nav-link-text">Explore</span>
          </NavLink>
        </div>
      </div>
    </nav>
  )
}
