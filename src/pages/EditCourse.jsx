import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { LoaderCircle, ArrowLeft } from "lucide-react";

import CourseForm from "../components/CourseForm";

import { getCourseById, updateCourse } from "../services/courseService";

import { getTeacherOptions } from "../services/teacherService";

const EditCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Data States
  const [course, setCourse] = useState(null);
  const [teachers, setTeachers] = useState([]);

  // API States
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [submitError, setSubmitError] = useState("");

  // Fetch Course and Teachers
  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setIsLoading(true);
      setLoadError("");

      try {
        // Execute Both API Requests Together
        const [courseResponse, teacherData] = await Promise.all([
          getCourseById(id, controller.signal),
          getTeacherOptions(controller.signal),
        ]);

        if (!courseResponse.success || !courseResponse.data) {
          throw new Error(courseResponse.message || "Course not found");
        }

        if (!controller.signal.aborted) {
          setCourse(courseResponse.data);
          setTeachers(teacherData);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setLoadError(
            error.response?.data?.message ||
              error.message ||
              "Unable to fetch course information.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      controller.abort();
    };
  }, [id]);

  // Handle Course Update
  const handleSubmit = async (data) => {
    setSubmitError("");

    // Extract Original Teacher ID
    const originalTeacherId =
      typeof course.teacher === "string"
        ? course.teacher
        : course.teacher?._id || course.teacher?.id || "";

    // Prepare Only Changed Fields
    const updatedData = Object.fromEntries(
      Object.entries(data).filter(([key, value]) => {
        const previousValue =
          key === "teacher" ? originalTeacherId : course[key];

        return String(value ?? "") !== String(previousValue ?? "");
      }),
    );

    // Skip Request If Nothing Changed
    if (Object.keys(updatedData).length === 0) {
      navigate(`/courses/${id}`, {
        replace: true,
      });

      return;
    }

    setIsSubmitting(true);

    try {
      const response = await updateCourse(id, updatedData);

      if (!response.success) {
        throw new Error(response.message || "Failed to update course");
      }

      // Navigate to Updated Course Details
      navigate(`/courses/${id}`, {
        replace: true,
      });
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
          error.message ||
          "Unable to update course.",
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

        <p className="text-sm text-text-secondary">
          Loading course information...
        </p>
      </div>
    );
  }

  // Error State
  if (loadError || !course) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-border bg-surface p-6"
      >
        <p className="font-medium text-danger">
          {loadError || "Course not found"}
        </p>

        <Link to="/courses" className="mt-4 inline-block text-sm text-primary">
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      {/* Back Button */}
      <Link
        to="/courses"
        className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-primary"
      >
        <ArrowLeft size={18} />
        Back to Courses
      </Link>

      {/* Reusable Course Form */}
      <CourseForm
        key={id}
        initialValues={course}
        teachers={teachers}
        onSubmit={handleSubmit}
        submitLabel="Save Changes"
        isSubmitting={isSubmitting}
        error={submitError}
      />
    </section>
  );
};

export default EditCourse;
