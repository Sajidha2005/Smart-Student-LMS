import { Outlet } from "react-router-dom";
import AdminSidebar from "../admin/AdminSidebar";

function AdminLayout() {
  return (
    <div style={{ display: "flex" }}>

      <AdminSidebar />

      <div style={{ flex: 1, padding: "20px", background: "#f3f4f6" }}>
        <Outlet />
      </div>

    </div>
  );
}

export default AdminLayout;