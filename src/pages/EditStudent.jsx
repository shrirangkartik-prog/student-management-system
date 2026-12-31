import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { LoaderCircle, ArrowLeft } from "lucide-react";

import StudentForm from "../components/StudentForm";
import useCourseOptions from "../hooks/useCourseOptions";

import { getStudentById, updateStudent } from "../services/studentService";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Student State
  const [student, setStudent] = useState(null);

  // Fetch Available Courses
  const {
    courses,
    isLoading: isCoursesLoading,
    error: courseError,
  } = useCourseOptions();

  // API States
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [submitError, setSubmitError] = useState("");

  // Fetch Existing Student Details
  useEffect(() => {
    const controller = new AbortController();

    const fetchStudent = async () => {
      setIsLoading(true);
      setLoadError("");

      try {
        const response = await getStudentById(id, controller.signal);

        if (!response.success || !response.data) {
          throw new Error(response.message || "Student not found");
        }

        if (!controller.signal.aborted) {
          setStudent(response.data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setLoadError(
            error.response?.data?.message ||
              error.message ||
              "Unable to fetch student details.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchStudent();

    return () => {
      controller.abort();
    };
  }, [id]);

  // Handle Student Update
  const handleSubmit = async (data) => {
    setSubmitError("");

    // Normalize Existing Course IDs
    const originalCourseIds = Array.isArray(student.courses)
      ? student.courses
          .map((course) =>
            typeof course === "string" ? course : course?._id || course?.id,
          )
          .filter(Boolean)
          .map(String)
          .sort()
      : [];

    // Prepare Only Changed Fields
    const updatedData = Object.fromEntries(
      Object.entries(data).filter(([key, value]) => {
        // Compare Selected Courses
        if (key === "courses") {
          const selectedCourseIds = [...value].map(String).sort();

          return (
            JSON.stringify(selectedCourseIds) !==
            JSON.stringify(originalCourseIds)
          );
        }

        // Compare Other Student Fields
        const previousValue =
          key === "dateOfBirth"
            ? student.dateOfBirth?.slice(0, 10)
            : student[key];

        return String(value ?? "") !== String(previousValue ?? "");
      }),
    );

    // Skip API Request If Nothing Changed
    if (Object.keys(updatedData).length === 0) {
      navigate(`/students/${id}`, {
        replace: true,
      });

      return;
    }

    setIsSubmitting(true);

    try {
      // PUT API Request
      const response = await updateStudent(id, updatedData);

      if (!response.success) {
        throw new Error(response.message || "Failed to update student");
      }

      // Navigate to Updated Student Details
      navigate(`/students/${id}`, {
        replace: true,
      });
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
          error.message ||
          "Unable to update student.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Loading State
  if (isLoading || isCoursesLoading) {
    return (
      <div
        role="status"
        className="flex min-h-[50vh] flex-col items-center justify-center gap-3"
      >
        <LoaderCircle size={32} className="animate-spin text-primary" />

        <p className="text-sm text-text-secondary">
          Loading student information and courses...
        </p>
      </div>
    );
  }

  // Error State
  if (loadError || courseError || !student) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-border bg-surface p-6"
      >
        <p className="font-medium text-danger">
          {loadError || courseError || "Student not found"}
        </p>

        <Link to="/students" className="mt-4 inline-block text-sm text-primary">
          Back to Students
        </Link>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      {/* Back Button */}
      <Link
        to="/students"
        className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-primary"
      >
        <ArrowLeft size={18} />
        Back to Students
      </Link>

      {/* Reusable Student Form */}
      <StudentForm
        key={id}
        initialValues={student}
        courses={courses}
        onSubmit={handleSubmit}
        submitLabel="Save Changes"
        isSubmitting={isSubmitting}
        error={submitError}
      />
    </section>
  );
};

export default EditStudent;
