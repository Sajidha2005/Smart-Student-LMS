import { useEffect, useState } from "react";
import API from "../services/api";

function TrainerDashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // GET COURSES
  const fetchCourses = async () => {
    try {
      setLoading(true);

      const res = await API.get("/trainer/courses");
      setCourses(res.data);

    } catch (err) {
      console.log(err);

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // LOADING UI
  if (loading) {
    return (
      <h3 style={{ padding: "20px", color: "#4f46e5" }}>
        ⏳ Loading dashboard...
      </h3>
    );
  }

  return (
    <div style={pageStyle}>

      <h1 style={{ marginBottom: "20px" }}>
        👨‍🏫 Trainer Dashboard
      </h1>

      {/* STATS CARDS */}
      <div style={statsContainer}>

        <div style={cardStyle}>
          <h3>Total Courses</h3>
          <h2>{courses.length}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Active Courses</h3>
          <h2>{courses.length}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Students Enrolled</h3>
          <h2>0</h2>
        </div>

      </div>

      {/* RECENT COURSES */}
      <h2 style={{ marginTop: "30px" }}>📚 Recent Courses</h2>

      {courses.length === 0 ? (
        <p style={{ color: "#6b7280" }}>
          No courses created yet.
        </p>
      ) : (
        courses.slice(0, 3).map((course) => (
          <div key={course._id} style={courseCard}>

            <h3 style={{ color: "#4f46e5" }}>
              {course.title}
            </h3>

            <p style={{ color: "#6b7280" }}>
              {course.description}
            </p>

          </div>
        ))
      )}

    </div>
  );
}

export default TrainerDashboard;

/* ================= STYLES ================= */

const pageStyle = {
  padding: "20px"
};

const statsContainer = {
  display: "flex",
  gap: "20px",
  flexWrap: "wrap",
  marginBottom: "30px"
};

const cardStyle = {
  flex: "1",
  minWidth: "200px",
  background: "#111827",
  color: "white",
  padding: "20px",
  borderRadius: "12px",
  textAlign: "center",
  boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
};

const courseCard = {
  background: "#f9fafb",
  padding: "15px",
  marginBottom: "10px",
  borderRadius: "10px",
  border: "1px solid #e5e7eb"
};