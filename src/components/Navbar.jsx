import { Link } from "react-router-dom";
import { FaBook } from "react-icons/fa";

function Navbar({ buttonText, buttonLink }) {
  return (
    <nav className="navbar">
      <div className="logo">
        <FaBook className="logo-icon" />
        <h1>Library Management</h1>
      </div>

      <Link to={buttonLink} className="nav-btn">
        {buttonText}
      </Link>
    </nav>
  );
}

export default Navbar;