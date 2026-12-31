import { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";

import {
  GraduationCap,
  UserRound,
  Mail,
  Lock,
  LoaderCircle,
  Eye,
  EyeOff,
} from "lucide-react";

import { registerUser } from "../services/authService";

const inputFields = [
  {
    label: "Full Name",
    name: "name",
    type: "text",
    placeholder: "Enter your full name",
    autoComplete: "name",
    icon: UserRound,
  },
  {
    label: "Email Address",
    name: "email",
    type: "email",
    placeholder: "Enter your email",
    autoComplete: "email",
    icon: Mail,
  },
  {
    label: "Password",
    name: "password",
    type: "password",
    placeholder: "Enter your password",
    autoComplete: "new-password",
    icon: Lock,
  },
  {
    label: "Confirm Password",
    name: "confirmPassword",
    type: "password",
    placeholder: "Confirm your password",
    autoComplete: "new-password",
    icon: Lock,
  },
];

const Register = () => {
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // API States
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // Handle Registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading) return;

    setError("");

    // Validate Full Name
    if (!formData.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    // Validate Passwords
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);

    try {
      // Prepare API Payload
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      };

      // POST Registration Request
      const response = await registerUser(payload);

      if (!response.success) {
        throw new Error(response.message || "Registration failed");
      }

      // Verify Administrator Role
      if (response.data?.user?.role !== "admin") {
        throw new Error(
          "Account created, but administrator access is unavailable.",
        );
      }

      // If No Token Is Returned, Redirect to Login
      if (!response.data?.token) {
        navigate("/login", {
          replace: true,
        });

        return;
      }

      // Store JWT Token
      sessionStorage.setItem("token", response.data.token);

      // Navigate to Dashboard
      navigate("/", {
        replace: true,
      });
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Unable to create account.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Redirect Already Logged-in Users
  if (sessionStorage.getItem("token")) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
        {/* Brand */}
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-sidebar text-white">
            <GraduationCap size={32} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-text-primary">
            Create Account
          </h1>

          <p className="mt-2 text-sm text-text-secondary">
            Register to Student Management System
          </p>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Form Fields */}
          {inputFields.map(({ icon: Icon, ...field }) => {
            const isPasswordField = field.type === "password";

            const isVisible =
              field.name === "password" ? showPassword : showConfirmPassword;

            return (
              <div key={field.name} className="space-y-2">
                <label
                  htmlFor={field.name}
                  className="block text-sm font-medium"
                >
                  {field.label}
                </label>

                <div className="relative">
                  {/* Left Icon */}
                  <Icon
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
                  />

                  {/* Input Field */}
                  <input
                    id={field.name}
                    name={field.name}
                    type={
                      isPasswordField
                        ? isVisible
                          ? "text"
                          : "password"
                        : field.type
                    }
                    autoComplete={field.autoComplete}
                    value={formData[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    required
                    className={`w-full rounded-lg border border-border py-3 pl-10 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 ${
                      isPasswordField ? "pr-12" : "pr-4"
                    }`}
                  />

                  {/* Password Visibility Button */}
                  {isPasswordField && (
                    <button
                      type="button"
                      onClick={() =>
                        field.name === "password"
                          ? setShowPassword((prev) => !prev)
                          : setShowConfirmPassword((prev) => !prev)
                      }
                      aria-label={`${isVisible ? "Hide" : "Show"} ${field.label}`}
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-text-secondary transition-colors hover:text-primary"
                    >
                      {isVisible ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {/* API Error */}
          {error && (
            <div
              role="alert"
              className="rounded-lg bg-danger/10 p-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Registration Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading && <LoaderCircle size={18} className="animate-spin" />}

            {isLoading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {/* Login Option */}
        <div className="mt-6 border-t border-border pt-6 text-center">
          <p className="mb-3 text-sm text-text-secondary">
            Already have an account?
          </p>

          <Link
            to="/login"
            className="flex w-full items-center justify-center rounded-lg border border-primary px-4 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
          >
            Sign In
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Register;
