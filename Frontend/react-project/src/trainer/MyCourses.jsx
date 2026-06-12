import { useEffect, useState } from "react";
import API from "../services/api";

function MyCourses() {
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

  // DELETE COURSE
  const deleteCourse = async (id) => {
    try {
      await API.delete(`/trainer/courses/${id}`);

      // refresh after delete
      fetchCourses();

    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // LOADING UI
  if (loading) {
    return (
      <h3 style={{ padding: "20px", color: "#4f46e5" }}>
        ⏳ Loading courses...
      </h3>
    );
  }

  return (
    <div style={pageStyle}>

      <h1 style={titleStyle}>📚 My Courses</h1>

      {courses.length === 0 ? (
        <p style={{ color: "#6b7280" }}>No courses created yet.</p>
      ) : (
        <div style={gridStyle}>

          {courses.map((course) => (
            <div key={course._id} style={cardStyle}>

              <h2 style={courseTitle}>{course.title}</h2>

              <p style={descStyle}>
                {course.description}
              </p>

              <div style={infoStyle}>
                👨‍🏫 {course.instructor}
              </div>

              <div style={infoStyle}>
                ⏳ {course.duration}
              </div>

              <button
                onClick={() => deleteCourse(course._id)}
                style={deleteBtn}
              >
                Delete Course
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default MyCourses;

/* ================= STYLES ================= */

const pageStyle = {
  padding: "20px"
};

const titleStyle = {
  color: "#111827",
  marginBottom: "20px"
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "20px"
};

const cardStyle = {
  background: "white",
  padding: "18px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  transition: "0.3s"
};

const courseTitle = {
  fontSize: "18px",
  marginBottom: "10px",
  color: "#4f46e5"
};

const descStyle = {
  fontSize: "14px",
  color: "#6b7280",
  marginBottom: "10px"
};

const infoStyle = {
  fontSize: "13px",
  color: "#374151",
  marginBottom: "5px"
};

const deleteBtn = {
  marginTop: "10px",
  width: "100%",
  padding: "10px",
  background: "#ef4444",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  transition: "0.2s"
};