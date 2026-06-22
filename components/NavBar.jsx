import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>

      <Link to="/destinations">
        Destinations
      </Link>

      <Link to="/bookings">
        Bookings
      </Link>

      <Link to="/services">
        Services
      </Link>

      <Link to="/about">
        About
      </Link>

      <Link to="/contact">
        Contact
      </Link>

      <Link to="/profile">
        Profile
      </Link>
    </nav>
  );
};

export default Navbar;