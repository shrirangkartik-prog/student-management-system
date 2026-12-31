import { useEffect, useState } from "react";

import { Outlet, useLocation, useNavigate, matchPath } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import { logoutUser, getUserProfile } from "../services/authService";

const pageTitles = {
  "/": "Dashboard",
  "/students": "Students",
  "/students/add": "Add Student",
  "/teachers": "Teachers",
  "/teachers/add": "Add Teacher",
  "/courses": "Courses",
  "/courses/add": "Add Course",
  "/attendance": "Attendance",
  "/attendance/mark": "Mark Attendance",
  "/profile": "Profile",
};

const dynamicTitles = [
  { path: "/students/:id/edit", title: "Edit Student" },
  { path: "/students/:id", title: "Student Details" },
  { path: "/teachers/:id/edit", title: "Edit Teacher" },
  { path: "/teachers/:id", title: "Teacher Details" },
  { path: "/courses/:id/edit", title: "Edit Course" },
  { path: "/courses/:id", title: "Course Details" },
];

const DashboardLayout = () => {
  // Layout States
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Profile States
  const [user, setUser] = useState(null);
  const [isProfileLoading, setIsProfileLoading] = useState(true);
  const [profileError, setProfileError] = useState("");
  const [profileRetry, setProfileRetry] = useState(0);

  const location = useLocation();
  const navigate = useNavigate();

  // Dynamic Page Title
  const title =
    pageTitles[location.pathname] ||
    dynamicTitles.find((route) => matchPath(route.path, location.pathname))
      ?.title ||
    "Page not found";

  // Fetch User Profile
  useEffect(() => {
    const controller = new AbortController();

    const fetchProfile = async () => {
      setIsProfileLoading(true);
      setProfileError("");

      try {
        const response = await getUserProfile(controller.signal);

        if (!response.success || !response.data) {
          throw new Error(response.message || "Failed to fetch profile");
        }

        if (!controller.signal.aborted) {
          setUser(response.data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setProfileError(
            error.response?.data?.message ||
              error.message ||
              "Unable to fetch profile.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsProfileLoading(false);
        }
      }
    };

    fetchProfile();

    return () => {
      controller.abort();
    };
  }, [profileRetry]);

  // Handle Logout
  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      await logoutUser();
    } catch {
      console.warn("Server logout could not be confirmed.");
    } finally {
      sessionStorage.removeItem("token");

      navigate("/auth", {
        replace: true,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onLogout={isLoggingOut ? undefined : handleLogout}
      />

      <div className="min-h-screen lg:ml-64">
        <Header
          title={title}
          user={user}
          isProfileLoading={isProfileLoading}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet
            context={{
              user,
              isProfileLoading,
              profileError,
              retryProfile: () => setProfileRetry((prev) => prev + 1),
            }}
          />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
