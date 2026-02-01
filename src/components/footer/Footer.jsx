import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="fb-footer">
      <div className="fb-footer-top">
        <a href="/">Home</a>
        <a href="/products">Products</a>
        <a href="/blog">Blog</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
        <a href="/help">Help</a>
        <a href="/privacy">Privacy & Policy</a>
        <a href="/terms">Terms & Conditions</a>
      </div>

      <div className="fb-footer-bottom">
        <p>© {new Date().getFullYear()} 2winkletech All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
