import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Plus,
  BookOpen,
  Eye,
  Pencil,
  Trash2,
  LoaderCircle,
} from "lucide-react";

import StatusBadge from "../components/StatusBadge";
import Pagination from "../components/Pagination";
import ConfirmDialog from "../components/ConfirmDialog";

import { getCourses, deleteCourse } from "../services/courseService";

const Courses = () => {
  // Course Data State
  const [courses, setCourses] = useState([]);
  const [total, setTotal] = useState(0);

  // API States
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  // Delete States
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Pagination
  const [page, setPage] = useState(1);
  const limit = 10;

  // Fetch Courses
  useEffect(() => {
    const controller = new AbortController();

    const fetchCourses = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await getCourses({ page, limit }, controller.signal);

        if (
          !response.success ||
          !Array.isArray(response.data) ||
          typeof response.pagination?.total !== "number"
        ) {
          throw new Error(response.message || "Failed to fetch courses");
        }

        if (!controller.signal.aborted) {
          setCourses(response.data);
          setTotal(response.pagination.total);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error.response?.data?.message ||
              error.message ||
              "Unable to fetch courses.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchCourses();

    return () => {
      controller.abort();
    };
  }, [page, retry]);

  // Handle Delete Course
  const handleDelete = async () => {
    if (!selectedCourse || isDeleting) return;

    const id = selectedCourse._id || selectedCourse.id;

    if (!id) {
      setDeleteError("Course ID is missing.");
      return;
    }

    setIsDeleting(true);
    setDeleteError("");

    try {
      const response = await deleteCourse(id);

      if (response?.success === false) {
        throw new Error(response.message || "Failed to delete course");
      }

      // Close Confirmation Dialog
      setSelectedCourse(null);

      // Return to Previous Page If Required
      if (courses.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      }

      // Refresh Courses
      setRetry((prev) => prev + 1);
    } catch (error) {
      setDeleteError(
        error.response?.data?.message ||
          error.message ||
          "Unable to delete course.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <section className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">
            All Courses
          </h2>

          <p className="mt-1 text-sm text-text-secondary">
            Manage courses and teacher assignments
          </p>
        </div>

        <Link
          to="/courses/add"
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-hover"
        >
          <Plus size={18} />
          Add Course
        </Link>
      </div>

      {/* Table Container */}
      <div className="rounded-xl border border-border bg-surface shadow-sm">
        {/* Loading State */}
        {isLoading ? (
          <div
            role="status"
            className="flex flex-col items-center justify-center gap-3 py-16"
          >
            <LoaderCircle size={30} className="animate-spin text-primary" />

            <p className="text-sm text-text-secondary">Loading courses...</p>
          </div>
        ) : error ? (
          /* Error State */
          <div role="alert" className="p-8 text-center">
            <p className="font-medium text-danger">{error}</p>

            <button
              onClick={() => setRetry((prev) => prev + 1)}
              className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm text-white"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            {/* Responsive Table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] text-left text-sm">
                <thead className="bg-background text-text-secondary">
                  <tr>
                    <th className="px-6 py-4">Course Name</th>
                    <th className="px-6 py-4">Department</th>
                    <th className="px-6 py-4">Credits</th>
                    <th className="px-6 py-4">Teacher</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {courses.map((course) => (
                    <tr
                      key={course._id || course.id || course.code}
                      className="border-b border-border transition-colors last:border-0 hover:bg-background/50"
                    >
                      {/* Course Title and Code */}
                      <td className="whitespace-nowrap px-6 py-4">
                        <p className="font-medium text-text-primary">
                          {course.title}
                        </p>

                        <p className="mt-1 text-xs text-text-secondary">
                          {course.code}
                        </p>
                      </td>

                      {/* Department */}
                      <td className="px-6 py-4 text-text-secondary">
                        {course.department}
                      </td>

                      {/* Credits */}
                      <td className="px-6 py-4">{course.credits ?? "—"}</td>

                      {/* Teacher */}
                      <td className="px-6 py-4 text-text-secondary">
                        {course.teacher?.name ||
                          (course.teacher ? "Assigned" : "Not assigned")}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <StatusBadge status={course.status} />
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {/* View Course */}
                          <Link
                            to={`/courses/${course._id || course.id}`}
                            title="View course"
                            aria-label="View course"
                            className="rounded-md p-2 text-text-secondary hover:bg-background"
                          >
                            <Eye size={18} />
                          </Link>

                          {/* Edit Course */}
                          <Link
                            to={`/courses/${course._id || course.id}/edit`}
                            title="Edit course"
                            aria-label="Edit course"
                            className="rounded-md p-2 text-primary hover:bg-primary/10"
                          >
                            <Pencil size={18} />
                          </Link>

                          {/* Delete Course */}
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedCourse(course);
                              setDeleteError("");
                            }}
                            title="Delete course"
                            aria-label="Delete course"
                            className="rounded-md p-2 text-danger hover:bg-danger/10"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Empty State */}
            {courses.length === 0 && (
              <div className="flex flex-col items-center justify-center gap-3 px-4 py-16">
                <BookOpen size={36} className="text-text-secondary" />

                <h3 className="font-semibold text-text-primary">
                  No courses found
                </h3>

                <p className="text-sm text-text-secondary">
                  Course records will appear here.
                </p>
              </div>
            )}

            {/* Pagination */}
            <Pagination
              page={page}
              limit={limit}
              total={total}
              onPageChange={setPage}
            />
          </>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      {selectedCourse && (
        <ConfirmDialog
          title="Delete Course?"
          message={`Are you sure you want to delete ${selectedCourse.title}? This action may be irreversible.`}
          confirmLabel="Delete Course"
          onConfirm={handleDelete}
          onCancel={() => setSelectedCourse(null)}
          isLoading={isDeleting}
          error={deleteError}
        />
      )}
    </section>
  );
};

export default Courses;
