
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.navbar}>
      <Link to="/" style={styles.logo}>
        Blog Management
      </Link>

      <Link to="/add-blog" style={styles.link}>
        Add Blog
      </Link>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#f2f2f2",
    borderBottom: "1px solid #ddd",
  },
  logo: {
    textDecoration: "none",
    color: "#333",
    fontSize: "20px",
    fontWeight: "bold",
  },
  link: {
    textDecoration: "none",
    color: "#007bff",
    fontSize: "16px",
  },
};

export default Navbar;
