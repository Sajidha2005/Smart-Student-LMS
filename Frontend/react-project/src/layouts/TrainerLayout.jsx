import { Outlet } from "react-router-dom";
import TrainerSidebar from "../components/TrainerSidebar";
import TopBar from "../components/TopBar";

function TrainerLayout() {
  return (
    <div className="dashboard-container">

      <TrainerSidebar />

      <div className="dashboard-main">

        <TopBar />

        <div className="dashboard-content">
          <Outlet />
        </div>

      </div>

    </div>
  );
}

export default TrainerLayout;