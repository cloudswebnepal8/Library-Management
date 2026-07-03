import { Link } from "react-router-dom";
import { LuBook } from "react-icons/lu";

function Navbar({ buttonText, buttonLink }) {
  return (
    <nav className="navbar">
      <div className="logo">
       <LuBook className="logo-icon" />
        <h1>Library Management</h1>
      </div>

      <Link to={buttonLink} className="nav-btn">
        {buttonText}
      </Link>
    </nav>
  );
}

export default Navbar;