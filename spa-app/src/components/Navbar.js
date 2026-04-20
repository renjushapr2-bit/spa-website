import { Link, useLocation } from "react-router-dom";
import { FaSpa } from "react-icons/fa";

function Navbar() {
  const location = useLocation();

  const linkStyle = (path) => ({
    margin: "0 15px",
    textDecoration: "none",
    color: location.pathname === path ? "#00d4ff" : "#fff",
    fontWeight: location.pathname === path ? "bold" : "normal",
    transition: "0.3s",
  });

  return (
    <nav style={styles.navbar}>
      {/* Logo Section */}
      <div style={styles.logoContainer}>
        <h2 style={styles.logoText}>
          <FaSpa style={styles.icon} /> Spa Time
        </h2>
      </div>

      {/* Links */}
      <div style={styles.navLinks}>
        <Link to="/" style={linkStyle("/")}>Home</Link>
        <Link to="/about" style={linkStyle("/about")}>About</Link>
        <Link to="/contact" style={linkStyle("/contact")}>Contact</Link>
        <Link to="/weather" style={linkStyle("/weather")}>Weather</Link>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "linear-gradient(90deg, #85064a, #7f064a)",
    boxShadow: "0 4px 10px rgba(76, 10, 45, 0.2)",
  },

  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  logoImg: {
    width: "40px",
    height: "40px",
    objectFit: "cover",
    borderRadius: "50%",
  },

  logoText: {
    color: "#fff",
    margin: 0,
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },

  icon: {
    color: "#d7a0c0",
  },

  navLinks: {
    display: "flex",
    alignItems: "center",
  },
};

export default Navbar;