import { useEffect, useState } from "react";
import API from "../services/api";
import DashboardCard from "../components/DashboardCard";
import "../styles/dashboard.css";

function StudentDashboard() {
  const [stats, setStats] = useState({
    courses: 0,
    assignments: 0,
    jobs: 0,
    progress: 0,
    appliedJobs: 0,
    interviews: 0,
    offers: 0
  });

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await API.get("/dashboard/stats");
        setStats(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    const fetchCourses = async () => {
      try {
        const res = await API.get("/courses");
        setCourses(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchDashboard();
    fetchCourses();
  }, []);

  return (
    <div className="dashboard">

      {/* Welcome */}
      <div className="welcome-banner">
        <div>
          <h1>Student DashBoard🧑‍🎓🧑‍🎓</h1>
          <h1>Welcome Back 👋</h1>
          <p>Continue your learning journey and become placement ready.</p>
        </div>

        <button className="explore-btn">
          Explore Courses
        </button>
      </div>

      {/* Cards */}
      <div className="dashboard-cards">

        <DashboardCard
          title="Courses"
          value={stats.courses || 0}
          icon="📚"
        />

        <DashboardCard
          title="Assignments"
          value={stats.assignments || 0}
          icon="📝"
        />

        <DashboardCard
          title="Progress"
          value={`${stats.progress || 0}%`}
          icon="📈"
        />

        <DashboardCard
          title="Jobs"
          value={stats.jobs || 0}
          icon="💼"
        />

      </div>

      {/* Progress + Placement */}
      <div className="dashboard-row">

        <div className="progress-section">

          <h2>Learning Progress</h2>

          <div className="progress-container">
            <div
              className="progress-fill"
              style={{ width: `${stats.progress || 0}%` }}
            >
              
            </div>
          </div>

          <p>{stats.progress || 0}% Course Completion</p>

        </div>

        <div className="placement-section">

          <h2>Placement Activity</h2>

          <p>💼 Applied Jobs : {stats.appliedJobs || 0}</p>
          <p>🎯 Interviews : {stats.interviews || 0}</p>
          <p>🏆 Offers : {stats.offers || 0}</p>

        </div>

      </div>

      {/* Recent Courses (NO DUMMY DATA NOW) */}
      <div className="courses-section">

        <h2>Recent Courses</h2>

        <div className="course-list">

          {courses.length === 0 ? (
            <p>No courses available</p>
          ) : (
            courses.slice(0, 3).map((course) => (
              <div key={course._id}>
                {course.title}
              </div>
            ))
          )}

        </div>

      </div>

    </div>
  );
}

export default StudentDashboard;