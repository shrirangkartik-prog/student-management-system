import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LoaderCircle } from "lucide-react";

import CourseForm from "../components/CourseForm";

import { getTeacherOptions } from "../services/teacherService";
import { createCourse } from "../services/courseService";

const AddCourse = () => {
  const navigate = useNavigate();

  // Teacher State
  const [teachers, setTeachers] = useState([]);

  // API States
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [submitError, setSubmitError] = useState("");

  // Fetch Teachers
  useEffect(() => {
    const controller = new AbortController();

    const fetchTeachers = async () => {
      setIsLoading(true);
      setLoadError("");

      try {
        const data = await getTeacherOptions(controller.signal);

        if (!controller.signal.aborted) {
          setTeachers(data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setLoadError(
            error.response?.data?.message ||
              error.message ||
              "Unable to fetch teachers.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchTeachers();

    return () => {
      controller.abort();
    };
  }, []);

  // Handle Course Creation
  const handleSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await createCourse(data);

      if (!response.success) {
        throw new Error(response.message || "Failed to create course");
      }

      navigate("/courses", { replace: true });
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
          error.message ||
          "Unable to create course.",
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

        <p className="text-sm text-text-secondary">Loading teachers...</p>
      </div>
    );
  }

  // Loading Error
  if (loadError) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-border bg-surface p-6"
      >
        <p className="text-danger">{loadError}</p>

        <Link to="/courses" className="mt-4 inline-block text-sm text-primary">
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <CourseForm
        teachers={teachers}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        error={submitError}
      />
    </section>
  );
};

export default AddCourse;
