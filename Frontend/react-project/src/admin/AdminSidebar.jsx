import { NavLink, useNavigate } from "react-router-dom";

function AdminSidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={sidebar}>

      <h2 style={{ color: "white", marginBottom: "20px" }}>
        Admin Panel
      </h2>

      <NavLink to="/admin/dashboard" style={link}>📊 Dashboard</NavLink>
      <NavLink to="/admin/users" style={link}>👥 Users</NavLink>
      <NavLink to="/admin/courses" style={link}>📚 Courses</NavLink>

      <button onClick={logout} style={logoutBtn}>
        🚪 Logout
      </button>

    </div>
  );
}

export default AdminSidebar;

const sidebar = {
  width: "220px",
  minHeight: "100vh",
  background: "#111827",
  padding: "20px"
};

const link = {
  display: "block",
  color: "white",
  padding: "10px",
  textDecoration: "none",
  marginBottom: "10px",
  borderRadius: "6px"
};

const logoutBtn = {
  marginTop: "20px",
  width: "100%",
  padding: "10px",
  background: "red",
  color: "white",
  border: "none",
  cursor: "pointer"
};