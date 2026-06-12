import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

function DashboardLayout() {
  return (
    <div className="dashboard-container">

      <Sidebar />

      <div className="dashboard-main">

        <TopBar />

        <div className="dashboard-content">
          <Outlet />
        </div>

      </div>

    </div>
  );
}

export default DashboardLayout;