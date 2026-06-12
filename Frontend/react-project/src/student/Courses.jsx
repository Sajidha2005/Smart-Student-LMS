import { useEffect, useState } from "react";
import API from "../services/api";
import "../styles/courses.css";

function Courses() {

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {

      const res = await API.get("/courses");

      setCourses(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div className="courses-page">

      <div className="courses-header">
        <div>
          <h1>📚 My Courses</h1>
          <p>
            Continue learning and improve your placement readiness.
          </p>
        </div>

        <button className="browse-btn">
          + Browse More Courses
        </button>
      </div>

      <div className="courses-stats">

        <div className="stat-box">
          <h2>{courses.length}</h2>
          <p>Total Courses</p>
        </div>

        <div className="stat-box">
          <h2>{courses.length}</h2>
          <p>Available</p>
        </div>

        <div className="stat-box">
          <h2>100%</h2>
          <p>Learning Access</p>
        </div>

        <div className="stat-box">
          <h2>∞</h2>
          <p>Opportunities</p>
        </div>

      </div>

      <div className="courses-grid">

        {courses.map((course) => (

          <div
            key={course._id}
            className="course-card"
          >

            <img
              src={
                course.image ||
                "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
              }
              alt={course.title}
              className="course-image"
            />

            <div className="course-content">

              <h3>{course.title}</h3>

              <p className="instructor">
                👨‍🏫 {course.instructor}
              </p>

              <div className="course-info">

                <span>
                  ⏳ {course.duration}
                </span>

              </div>

              <p>
                {course.description}
              </p>

              <button className="continue-btn">
                Continue Learning
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Courses;