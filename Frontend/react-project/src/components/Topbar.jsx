import { Link, useNavigate } from "react-router-dom";
import "../styles/topbar.css";

function TopBar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="topbar">

      {/* LEFT - BRAND */}
      <div className="topbar-left">
        <h2>📘 Smart LMS</h2>
      </div>

      {/* CENTER - SEARCH */}
      <div className="topbar-search">
        <input type="text" placeholder="Search courses, assignments..." />
      </div>

      {/* RIGHT - ACTIONS */}
      <div className="topbar-right">

        <Link to="/student/dashboard">Dashboard</Link>
        <Link to="/student/courses">Courses</Link>

        <div className="profile">
          <span className="avatar">👤</span>
        </div>

        <button onClick={logout} className="logout-btn">
          Logout
        </button>

      </div>

    </div>
  );
}

export default TopBar;