import React from "react";
import "../../Style/footer.css";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-links">
        <ul>
          <NavLink to={"/"}>About us</NavLink>
          <NavLink to={"/"}>Contact Us</NavLink>
          <NavLink to={"/"}>Terms & Conditions</NavLink>
          <NavLink to={"/"}>Privacy Policy</NavLink>
          <NavLink to={"/"}>FAQs</NavLink>
        </ul>
      </div>
      <div className="footer-info">
        <p>&copy; 2025 Nati Mart. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
