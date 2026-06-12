import { useEffect, useState } from "react";
import API from "../services/api";

function ManageCourses() {
  const [courses, setCourses] = useState([]);

  const fetchCourses = async () => {
    const token = localStorage.getItem("token");

    const res = await API.get("/admin/courses", {
      headers: { Authorization: `Bearer ${token}` }
    });

    setCourses(res.data);
  };

  const deleteCourse = async (id) => {
    const token = localStorage.getItem("token");

    await API.delete(`/admin/courses/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    fetchCourses();
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <div>
      <h2>📚 Manage Courses</h2>

      {courses.map(course => (
        <div key={course._id} style={box}>
          <div>
            <b>{course.title}</b>
            <p>{course.description}</p>
          </div>

          <button onClick={() => deleteCourse(course._id)} style={btn}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default ManageCourses;

const box = {
  background: "white",
  padding: "10px",
  marginTop: "10px",
  display: "flex",
  justifyContent: "space-between",
  borderRadius: "8px"
};

const btn = {
  background: "red",
  color: "white",
  border: "none",
  padding: "8px"
};