import { Routes, Route, Navigate } from "react-router-dom";

/* Pages */
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";

/* Student */
import StudentDashboard from "../student/StudentDashboard";
import Courses from "../student/Courses";
import Assignments from "../student/Assignments";
import Jobs from "../student/Jobs";
import Profile from "../student/Profile";

/* Trainer */
import TrainerDashboard from "../trainer/TrainerDashboard";
import CreateCourse from "../trainer/CreateCourse";
import MyCourses from "../trainer/MyCourses";
import TrainerProfile from "../trainer/TrainerProfile";

/* Admin */
import AdminDashboard from "../admin/AdminDashboard";
import ManageUsers from "../admin/ManageUsers";
import ManageCourses from "../admin/ManageCourses";

/* Layouts */
import DashboardLayout from "../layouts/DashboardLayout";
import TrainerLayout from "../layouts/TrainerLayout";
import AdminLayout from "../layouts/AdminLayout";

/* SIMPLE ROUTE */
function AppRoutes() {
  return (
    <Routes>

      {/* PUBLIC */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* STUDENT */}
      <Route path="/student" element={<DashboardLayout />}>
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="courses" element={<Courses />} />
        <Route path="assignments" element={<Assignments />} />
        <Route path="jobs" element={<Jobs />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      {/* TRAINER */}
      <Route path="/trainer" element={<TrainerLayout />}>
        <Route path="dashboard" element={<TrainerDashboard />} />
        <Route path="create-course" element={<CreateCourse />} />
        <Route path="my-courses" element={<MyCourses />} />
        <Route path="profile" element={<TrainerProfile />} />
      </Route>

      {/* ADMIN */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<ManageUsers />} />
        <Route path="courses" element={<ManageCourses />} />
      </Route>

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/" />} />

    </Routes>
  );
}

export default AppRoutes;