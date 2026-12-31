import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LoaderCircle } from "lucide-react";

import AttendanceForm from "../components/AttendanceForm";

import { getStudentOptions } from "../services/studentService";
import { getCourseOptions } from "../services/courseService";
import { markAttendance } from "../services/attendanceService";

const MarkAttendance = () => {
  const navigate = useNavigate();

  // Data States
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  // API States
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [submitError, setSubmitError] = useState("");

  // Fetch Students and Courses
  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setIsLoading(true);
      setLoadError("");

      try {
        const [studentData, courseData] = await Promise.all([
          getStudentOptions(controller.signal),
          getCourseOptions(controller.signal),
        ]);

        if (!controller.signal.aborted) {
          setStudents(studentData);
          setCourses(courseData);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setLoadError(
            error.response?.data?.message ||
              error.message ||
              "Unable to fetch students and courses.",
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
  }, []);

  // Handle Mark Attendance
  const handleSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await markAttendance(data);

      if (!response.success) {
        throw new Error(response.message || "Failed to mark attendance");
      }

      // Return to Attendance Page With Selected Date
      navigate("/attendance", {
        replace: true,
        state: { date: data.date },
      });
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
          error.message ||
          "Unable to mark attendance.",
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
          Loading students and courses...
        </p>
      </div>
    );
  }

  // Error State
  if (loadError) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-border bg-surface p-6"
      >
        <p className="text-danger">{loadError}</p>

        <Link
          to="/attendance"
          className="mt-4 inline-block text-sm text-primary"
        >
          Back to Attendance
        </Link>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <AttendanceForm
        students={students}
        courses={courses}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        error={submitError}
      />
    </section>
  );
};

export default MarkAttendance;
