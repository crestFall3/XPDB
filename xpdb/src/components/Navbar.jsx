import { Link, useNavigate } from "react-router-dom";
import '../styles/navbar.css'

export default function Navbar() {
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.search.value.trim();
    if (query) {
      navigate(`/search/${encodeURIComponent(query)}`);
      e.target.reset(); // optional: clear input after search
    }
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">XPDB</Link>
      </div>

      <ul className="nav-links">
        <li><Link to="/trending">Trending</Link></li>
        <li><Link to="/releases">New Releases</Link></li>
        <li>
          <form onSubmit={handleSearch} className="search-form">
            <input type="text" name="search" placeholder="Search games..." />
            <button type="submit">Go</button>
          </form>
        </li>
      </ul>
    </nav>
  );
}
