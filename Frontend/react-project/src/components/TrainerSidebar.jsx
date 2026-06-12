import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaPlusCircle,
  FaBook,
  FaUser,
  FaSignOutAlt
} from "react-icons/fa";

function TrainerSidebar() {
  return (
    <div className="sidebar">

      <h2 className="logo">Trainer Panel</h2>

      <NavLink to="/trainer/dashboard" className="menu-item">
        <FaTachometerAlt /> Dashboard
      </NavLink>

      <NavLink to="/trainer/create-course" className="menu-item">
        <FaPlusCircle /> Create Course
      </NavLink>

      <NavLink to="/trainer/my-courses" className="menu-item">
        <FaBook /> My Courses
      </NavLink>

      <NavLink to="/trainer/profile" className="menu-item">
        <FaUser /> Profile
      </NavLink>

      <div className="menu-item logout">
        <FaSignOutAlt /> Logout
      </div>

    </div>
  );
}

export default TrainerSidebar;