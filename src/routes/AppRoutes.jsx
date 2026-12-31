import { Routes, Route } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "./ProtectedRoute";

// Authentication
import Login from "../pages/Login";

// Dashboard
import Dashboard from "../pages/Dashboard";

// Students
import Students from "../pages/Students";
import AddStudent from "../pages/AddStudent";
import ViewStudent from "../pages/ViewStudent";
import EditStudent from "../pages/EditStudent";

// Teachers
import Teachers from "../pages/Teachers";
import AddTeacher from "../pages/AddTeacher";
import ViewTeacher from "../pages/ViewTeacher";
import EditTeacher from "../pages/EditTeacher";

// Courses
import Courses from "../pages/Courses";
import AddCourse from "../pages/AddCourse";
import ViewCourse from "../pages/ViewCourse";
import EditCourse from "../pages/EditCourse";

// Other Pages
import Attendance from "../pages/Attendance";
import MarkAttendance from "../pages/MarkAttendance";
import Profile from "../pages/Profile";
import AuthLanding from "../pages/AuthLanding";
import Register from "../pages/Register";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/auth" element={<AuthLanding />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<DashboardLayout />}>
          {/* Dashboard */}
          <Route index element={<Dashboard />} />

          {/* Students */}
          <Route path="students" element={<Students />} />
          <Route path="students/add" element={<AddStudent />} />
          <Route path="students/:id" element={<ViewStudent />} />
          <Route path="students/:id/edit" element={<EditStudent />} />

          {/* Teachers */}
          <Route path="teachers" element={<Teachers />} />
          <Route path="teachers/add" element={<AddTeacher />} />
          <Route path="teachers/:id" element={<ViewTeacher />} />
          <Route path="teachers/:id/edit" element={<EditTeacher />} />

          {/* Courses */}
          <Route path="courses" element={<Courses />} />
          <Route path="courses/add" element={<AddCourse />} />
          <Route path="courses/:id" element={<ViewCourse />} />
          <Route path="courses/:id/edit" element={<EditCourse />} />

          {/* Other Pages */}
          <Route path="attendance" element={<Attendance />} />
          <Route path="attendance/mark" element={<MarkAttendance />} />
          <Route path="profile" element={<Profile />} />

          {/* Fallback Route */}
          <Route path="*" element={<div>404 - Page not found</div>} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
