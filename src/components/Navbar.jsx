import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Movie Explorer home">
        <span className="brand-mark">ME</span>
        <span>Movie Explorer</span>
      </Link>
      <nav className="header-nav" aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/search" className="header-search-link">Search</NavLink>
        <NavLink to="/#popular">Popular movies</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;