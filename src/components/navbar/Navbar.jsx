import { useState, useEffect } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import Home from "../home/Home";
import Blog from "../blog/Blog";

const Navbar = ({ homeReload }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="logo" onClick={homeReload}>
        Twinkle<span>Pro</span>
      </div>
      <button
        className="menu-icon"
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
      >
        {isOpen ? "×" : "☰"}
      </button>
      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li onClick={homeReload}>
          <Link to="/" element={<Home />}>
            HOME
          </Link>
        </li>
        <li>
          <Link to="/blog" element={<Blog />}>
            BLOG
          </Link>
        </li>
        <li>
          <Link to="/products">PRODUCTS</Link>
        </li>
        <li>
          <Link to="/about">ABOUT</Link>
        </li>
        <li>
          <Link to="/contact">CONTACT</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
