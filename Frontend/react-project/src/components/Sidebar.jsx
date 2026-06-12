import { NavLink, useNavigate } from "react-router-dom";
import "./../styles/sidebar.css";

function Sidebar() {
  const navigate = useNavigate();
  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  navigate("/login");
};



  return (
    <div className="sidebar">

      <div className="logo-section">
        <h2>Smart LMS</h2>
      </div>

      <div className="menu">

        <NavLink to="/student/dashboard" className="menu-item">
          📊 Dashboard
        </NavLink>

        <NavLink to="/student/courses" className="menu-item">
          📚 Courses
        </NavLink>

        <NavLink to="/student/assignments" className="menu-item">
          📝 Assignments
        </NavLink>

        <NavLink to="/student/jobs" className="menu-item">
          💼 Jobs
        </NavLink>

        <NavLink to="/student/profile" className="menu-item">
          👤 Profile
        </NavLink>

      </div>

      <button className="logout-btn" onClick={handleLogout}>
        🚪 Logout
      </button>

    </div>
  );
}

export default Sidebar;