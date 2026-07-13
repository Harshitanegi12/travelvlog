import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">TravelScapes</div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#destination">Destinations</a></li>
        <li><a href="#blog">Blogs</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;