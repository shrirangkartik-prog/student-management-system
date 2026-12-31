import { Link, Navigate } from "react-router-dom";
import { GraduationCap, LogIn, UserPlus } from "lucide-react";

const AuthLanding = () => {
  const token = sessionStorage.getItem("token");

  // If Already Logged In
  if (token) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 text-center shadow-sm sm:p-8">
        {/* Logo */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-sidebar text-white">
          <GraduationCap size={32} />
        </div>

        {/* Heading */}
        <h1 className="mt-6 text-2xl font-bold text-text-primary">
          Student Management System
        </h1>

        <p className="mt-2 text-sm text-text-secondary">Administrator Portal</p>

        {/* Authentication Options */}
        <div className="mt-8 space-y-4">
          <Link
            to="/login"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            <LogIn size={18} />
            Login
          </Link>

          <Link
            to="/register"
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold text-sidebar transition-colors hover:bg-background"
          >
            <UserPlus size={18} />
            Create Account
          </Link>
        </div>
      </div>
    </main>
  );
};

export default AuthLanding;
