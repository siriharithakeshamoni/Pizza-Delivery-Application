import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav style={styles.nav}>
      <h2>🍕 PizzaApp</h2>
      <div>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/login" style={styles.link}>Login</Link>
        <Link to="/register" style={styles.link}>Register</Link>
        <Link to="/cart" style={styles.link}>
          Cart ({cartCount})
        </Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#ff4d4d",
    color: "white",
  },
  link: {
    marginLeft: "15px",
    textDecoration: "none",
    color: "white",
    fontWeight: "bold",
  },
};

export default Navbar;