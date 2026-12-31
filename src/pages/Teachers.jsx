import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Contact, Eye, Pencil, Trash2, LoaderCircle } from "lucide-react";

import StatusBadge from "../components/StatusBadge";
import Pagination from "../components/Pagination";
import ConfirmDialog from "../components/ConfirmDialog";

import { getTeachers, deleteTeacher } from "../services/teacherService";

const Teachers = () => {
  // Teacher Data State
  const [teachers, setTeachers] = useState([]);
  const [total, setTotal] = useState(0);

  // API States
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  // Delete States
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Pagination
  const [page, setPage] = useState(1);
  const limit = 10;

  // Fetch Teachers
  useEffect(() => {
    const controller = new AbortController();

    const fetchTeachers = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await getTeachers({ page, limit }, controller.signal);

        if (
          !response.success ||
          !Array.isArray(response.data) ||
          typeof response.pagination?.total !== "number"
        ) {
          throw new Error(response.message || "Failed to fetch teachers");
        }

        if (!controller.signal.aborted) {
          setTeachers(response.data);
          setTotal(response.pagination.total);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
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
  }, [page, retry]);

  // Handle Delete Teacher
  const handleDelete = async () => {
    if (!selectedTeacher || isDeleting) return;

    const id = selectedTeacher._id || selectedTeacher.id;

    if (!id) {
      setDeleteError("Teacher ID is missing.");
      return;
    }

    setIsDeleting(true);
    setDeleteError("");

    try {
      const response = await deleteTeacher(id);

      if (response?.success === false) {
        throw new Error(response.message || "Failed to delete teacher");
      }

      // Close Confirmation Dialog
      setSelectedTeacher(null);

      // Return to Previous Page If Required
      if (teachers.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      }

      // Refresh Teachers
      setRetry((prev) => prev + 1);
    } catch (error) {
      setDeleteError(
        error.response?.data?.message ||
          error.message ||
          "Unable to delete teacher.",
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
            All Teachers
          </h2>

          <p className="mt-1 text-sm text-text-secondary">
            Manage teacher records
          </p>
        </div>

        <Link
          to="/teachers/add"
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-hover"
        >
          <Plus size={18} />
          Add Teacher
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

            <p className="text-sm text-text-secondary">Loading teachers...</p>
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
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Subject</th>
                    <th className="px-6 py-4">Department</th>
                    <th className="px-6 py-4">Experience</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {teachers.map((teacher) => (
                    <tr
                      key={teacher._id || teacher.id || teacher.email}
                      className="border-b border-border transition-colors last:border-0 hover:bg-background/50"
                    >
                      {/* Teacher Name */}
                      <td className="whitespace-nowrap px-6 py-4">
                        <p className="font-medium text-text-primary">
                          {teacher.name}
                        </p>

                        <p className="mt-1 text-xs text-text-secondary">
                          {teacher.email}
                        </p>
                      </td>

                      {/* Subject */}
                      <td className="px-6 py-4 text-text-secondary">
                        {teacher.subject}
                      </td>

                      {/* Department */}
                      <td className="px-6 py-4 text-text-secondary">
                        {teacher.department}
                      </td>

                      {/* Experience */}
                      <td className="px-6 py-4">
                        {teacher.experienceYears ?? "—"}
                        {teacher.experienceYears != null && " years"}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <StatusBadge status={teacher.status} />
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {/* View Teacher */}
                          <Link
                            to={`/teachers/${teacher._id || teacher.id}`}
                            title="View teacher"
                            aria-label="View teacher"
                            className="rounded-md p-2 text-text-secondary hover:bg-background"
                          >
                            <Eye size={18} />
                          </Link>

                          {/* Edit Teacher */}
                          <Link
                            to={`/teachers/${teacher._id || teacher.id}/edit`}
                            title="Edit teacher"
                            aria-label="Edit teacher"
                            className="rounded-md p-2 text-primary hover:bg-primary/10"
                          >
                            <Pencil size={18} />
                          </Link>

                          {/* Delete Teacher */}
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedTeacher(teacher);
                              setDeleteError("");
                            }}
                            title="Delete teacher"
                            aria-label="Delete teacher"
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
            {teachers.length === 0 && (
              <div className="flex flex-col items-center justify-center gap-3 px-4 py-16">
                <Contact size={36} className="text-text-secondary" />

                <h3 className="font-semibold text-text-primary">
                  No teachers found
                </h3>

                <p className="text-sm text-text-secondary">
                  Teacher records will appear here.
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
      {selectedTeacher && (
        <ConfirmDialog
          title="Delete Teacher?"
          message={`Are you sure you want to delete ${selectedTeacher.name}? This action may be irreversible.`}
          confirmLabel="Delete Teacher"
          onConfirm={handleDelete}
          onCancel={() => setSelectedTeacher(null)}
          isLoading={isDeleting}
          error={deleteError}
        />
      )}
    </section>
  );
};

export default Teachers;
