import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h1>Fake Store</h1>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/products" style={styles.link}>Products</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "grey",
    padding: "15px",
    color: "#fff"
  },
  links: {
    display: "flex",
    gap: "15px"
  },
  link: {
    textDecoration: "none",
    color: "#fff",
    fontWeight: "bold"
  }
};

export default Navbar;
