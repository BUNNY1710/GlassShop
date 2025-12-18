import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav style={navBar}>
      <div style={logo} onClick={() => navigate("/dashboard")}>
        🧱 Glass Shop
      </div>

      <div style={menu}>
        <NavLink to="/dashboard" style={link} className="nav-link">
          Dashboard
        </NavLink>

        <NavLink to="/manage-stock" style={link} className="nav-link">
          Manage Stock
        </NavLink>

        <NavLink to="/view-stock" style={link} className="nav-link">
          View Stock
        </NavLink>

        <NavLink to="/ai" style={link} className="nav-link">
          AI Assistant
        </NavLink>
      </div>

      <button style={logoutBtn} onClick={logout}>
        Logout
      </button>
    </nav>
  );
}

export default Navbar;

/* ===================== STYLES ===================== */

const navBar = {
  position: "sticky",
  top: 0,
  zIndex: 1000,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "14px 30px",
  background: "rgba(0, 0, 0, 0.75)",
  backdropFilter: "blur(14px)",
  borderBottom: "1px solid rgba(255,255,255,0.1)",
};

const logo = {
  fontSize: "20px",
  fontWeight: "700",
  color: "#ffffff",
  cursor: "pointer",
  letterSpacing: "0.5px",
};

const menu = {
  display: "flex",
  gap: "26px",
};

const link = ({ isActive }) => ({
  color: isActive ? "#4ADE80" : "#d1d5db",
  fontWeight: isActive ? "600" : "500",
  textDecoration: "none",
  fontSize: "15px",
  padding: "6px 10px",
  borderRadius: "8px",
  transition: "all 0.3s ease",
  background: isActive ? "rgba(74, 222, 128, 0.15)" : "transparent",
});

const logoutBtn = {
  background: "linear-gradient(135deg, #ef4444, #dc2626)",
  border: "none",
  color: "white",
  padding: "8px 16px",
  borderRadius: "10px",
  fontWeight: "600",
  cursor: "pointer",
  transition: "transform 0.2s ease",
};
