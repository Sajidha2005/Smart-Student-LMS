import { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");

      const userRes = await API.get("/admin/users", {
        headers: { Authorization: `Bearer ${token}` }
      });

      const courseRes = await API.get("/admin/courses", {
        headers: { Authorization: `Bearer ${token}` }
      });

      setUsers(userRes.data);
      setCourses(courseRes.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>

      <h1>📊 Admin Dashboard</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>

        <div style={card}>
          <h3>Total Users</h3>
          <h2>{users.length}</h2>
        </div>

        <div style={card}>
          <h3>Total Courses</h3>
          <h2>{courses.length}</h2>
        </div>

        <div style={card}>
          <h3>Trainers</h3>
          <h2>{users.filter(u => u.role === "trainer").length}</h2>
        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;

const card = {
  flex: 1,
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
};