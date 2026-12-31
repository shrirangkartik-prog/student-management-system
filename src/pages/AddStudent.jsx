import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LoaderCircle } from "lucide-react";

import StudentForm from "../components/StudentForm";
import useCourseOptions from "../hooks/useCourseOptions";

import { createStudent } from "../services/studentService";

const AddStudent = () => {
  const navigate = useNavigate();

  // Fetch Course Options
  const { courses, isLoading, error: courseError } = useCourseOptions();

  // Submission States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Handle Student Creation
  const handleSubmit = async (data) => {
    setIsSubmitting(true);
    setError("");

    try {
      const response = await createStudent(data);

      if (!response.success) {
        throw new Error(response.message || "Failed to create student");
      }

      navigate("/students", {
        replace: true,
      });
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Unable to create student.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Loading State
  if (isLoading) {
    return (
      <div
        role="status"
        className="flex min-h-[50vh] flex-col items-center justify-center gap-3"
      >
        <LoaderCircle size={32} className="animate-spin text-primary" />

        <p className="text-sm text-text-secondary">Loading courses...</p>
      </div>
    );
  }

  // Course Loading Error
  if (courseError) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-border bg-surface p-6"
      >
        <p className="text-danger">{courseError}</p>

        <Link to="/students" className="mt-4 inline-block text-sm text-primary">
          Back to Students
        </Link>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <StudentForm
        courses={courses}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        error={error}
      />
    </section>
  );
};

export default AddStudent;
