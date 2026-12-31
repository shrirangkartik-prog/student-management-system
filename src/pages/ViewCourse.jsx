import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, LoaderCircle } from "lucide-react";

import StatusBadge from "../components/StatusBadge";

import { getCourseById } from "../services/courseService";
import { getTeacherById } from "../services/teacherService";

const ViewCourse = () => {
  const { id } = useParams();

  // Course State
  const [course, setCourse] = useState(null);
  const [teacherName, setTeacherName] = useState("Not assigned");

  // API States
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Course Details
  useEffect(() => {
    const controller = new AbortController();

    const fetchCourse = async () => {
      setIsLoading(true);
      setError("");
      setTeacherName("Not assigned");

      try {
        // GET Course
        const response = await getCourseById(id, controller.signal);

        if (!response.success || !response.data) {
          throw new Error(response.message || "Course not found");
        }

        const courseData = response.data;

        if (controller.signal.aborted) return;

        setCourse(courseData);

        // Handle Related Teacher Data
        if (courseData.teacher?.name) {
          // Teacher Object Already Available
          setTeacherName(courseData.teacher.name);
        } else if (courseData.teacher) {
          // Extract Teacher ID
          const teacherId =
            typeof courseData.teacher === "string"
              ? courseData.teacher
              : courseData.teacher._id || courseData.teacher.id;

          if (teacherId) {
            try {
              // GET Related Teacher
              const teacherResponse = await getTeacherById(
                teacherId,
                controller.signal,
              );

              if (!controller.signal.aborted) {
                setTeacherName(
                  teacherResponse.data?.name || "Teacher details unavailable",
                );
              }
            } catch {
              if (!controller.signal.aborted) {
                setTeacherName("Teacher details unavailable");
              }
            }
          } else {
            setTeacherName("Teacher details unavailable");
          }
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error.response?.data?.message ||
              error.message ||
              "Unable to fetch course details.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchCourse();

    return () => {
      controller.abort();
    };
  }, [id]);

  // Loading State
  if (isLoading) {
    return (
      <div
        role="status"
        className="flex min-h-[50vh] flex-col items-center justify-center gap-3"
      >
        <LoaderCircle size={32} className="animate-spin text-primary" />

        <p className="text-sm text-text-secondary">Loading course details...</p>
      </div>
    );
  }

  // Error State
  if (error || !course) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-border bg-surface p-6"
      >
        <p className="font-medium text-danger">{error || "Course not found"}</p>

        <Link to="/courses" className="mt-4 inline-block text-sm text-primary">
          Back to Courses
        </Link>
      </div>
    );
  }

  // Course Information
  const courseDetails = [
    { label: "Course Title", value: course.title },
    { label: "Course Code", value: course.code },
    { label: "Department", value: course.department },
    { label: "Credits", value: course.credits },
    { label: "Assigned Teacher", value: teacherName },
  ];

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

      {/* Course Details Card */}
      <div className="rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-8">
        {/* Course Header */}
        <div className="flex flex-wrap items-center gap-4 border-b border-border pb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <BookOpen size={32} />
          </div>

          <div className="flex-1">
            <h2 className="text-xl font-semibold">{course.title}</h2>

            <p className="mt-1 text-sm text-text-secondary">{course.code}</p>
          </div>

          <StatusBadge status={course.status} />
        </div>

        {/* Course Information */}
        <h3 className="mt-6 text-lg font-semibold">Course Details</h3>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courseDetails.map((detail) => (
            <div key={detail.label} className="space-y-2">
              <p className="text-sm text-text-secondary">{detail.label}</p>

              <p className="break-words font-medium text-text-primary">
                {detail.value ?? "Not provided"}
              </p>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="mt-8 border-t border-border pt-6">
          <h3 className="text-lg font-semibold">Course Description</h3>

          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-text-secondary">
            {course.description || "No description available."}
          </p>
        </div>
      </div>
    </section>
  );
};

export default ViewCourse;
