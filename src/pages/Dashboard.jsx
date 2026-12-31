import { useEffect, useState } from "react";
import {
  Users,
  Contact,
  BookOpen,
  UserCheck,
  UserX,
  Clock,
  LoaderCircle,
} from "lucide-react";

import StatCard from "../components/StatCard";
import AttendanceOverview from "../components/AttendanceOverview";
import QuickActions from "../components/QuickActions";

import { getDashboardStats } from "../services/dashboardService";

const statistics = [
  {
    title: "Total Students",
    dataKey: "totalStudents",
    icon: Users,
    variant: "primary",
  },
  {
    title: "Total Teachers",
    dataKey: "totalTeachers",
    icon: Contact,
    variant: "primary",
  },
  {
    title: "Total Courses",
    dataKey: "totalCourses",
    icon: BookOpen,
    variant: "primary",
  },
  {
    title: "Present Students",
    dataKey: "presentStudents",
    icon: UserCheck,
    variant: "success",
  },
  {
    title: "Absent Students",
    dataKey: "absentStudents",
    icon: UserX,
    variant: "danger",
  },
  {
    title: "Late Students",
    dataKey: "lateStudents",
    icon: Clock,
    variant: "warning",
  },
];

const Dashboard = () => {
  // API States
  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  // Fetch Dashboard Data
  useEffect(() => {
    const controller = new AbortController();

    const fetchDashboard = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await getDashboardStats(controller.signal);

        if (!response.success || !response.data) {
          throw new Error(response.message || "Failed to fetch dashboard");
        }

        if (!controller.signal.aborted) {
          setDashboardData(response.data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error.response?.data?.message ||
              error.message ||
              "Unable to fetch dashboard data.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchDashboard();

    return () => {
      controller.abort();
    };
  }, [retry]);

  // Loading State
  if (isLoading) {
    return (
      <div
        role="status"
        className="flex min-h-[60vh] flex-col items-center justify-center gap-3"
      >
        <LoaderCircle size={32} className="animate-spin text-primary" />

        <p className="text-sm text-text-secondary">Loading dashboard...</p>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-danger/30 bg-surface p-6"
      >
        <h2 className="font-semibold text-danger">Failed to load dashboard</h2>

        <p className="mt-2 text-sm text-text-secondary">{error}</p>

        <button
          onClick={() => setRetry((prev) => prev + 1)}
          className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Dashboard UI
  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold text-text-primary">Overview</h2>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-6">
        {statistics.map((stat) => (
          <StatCard
            key={stat.dataKey}
            title={stat.title}
            value={dashboardData[stat.dataKey] ?? "—"}
            icon={stat.icon}
            variant={stat.variant}
          />
        ))}
      </div>

      {/* Attendance and Quick Actions */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_1fr]">
        <AttendanceOverview data={dashboardData} />

        <QuickActions />
      </div>
    </section>
  );
};

export default Dashboard;
