import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Users,
  Eye,
  Pencil,
  Trash2,
  LoaderCircle,
} from "lucide-react";

import StatusBadge from "../components/StatusBadge";
import Pagination from "../components/Pagination";
import ConfirmDialog from "../components/ConfirmDialog";

import useDebounce from "../hooks/useDebounce";

import { getStudents, deleteStudent } from "../services/studentService";

const selectClass =
  "w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-primary sm:w-auto";

const Students = () => {
  // Student Data State
  const [students, setStudents] = useState([]);
  const [total, setTotal] = useState(0);

  // API States
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  // Delete States
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Filter State
  const [filters, setFilters] = useState({
    search: "",
    department: "",
    semester: "",
    status: "",
  });

  // Pagination
  const [page, setPage] = useState(1);
  const limit = 10;

  // Debounced Search
  const debouncedSearch = useDebounce(filters.search, 400);

  // Handle Filter Changes
  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));

    setPage(1);
  };

  // Fetch Students
  useEffect(() => {
    setIsLoading(true);

    // Wait Until User Stops Typing
    if (filters.search !== debouncedSearch) {
      return;
    }

    const controller = new AbortController();

    const fetchStudents = async () => {
      setError("");

      try {
        const response = await getStudents(
          {
            ...filters,
            search: debouncedSearch,
            page,
            limit,
          },
          controller.signal,
        );

        if (
          !response.success ||
          !Array.isArray(response.data) ||
          typeof response.pagination?.total !== "number"
        ) {
          throw new Error(response.message || "Failed to fetch students");
        }

        if (!controller.signal.aborted) {
          setStudents(response.data);
          setTotal(response.pagination.total);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error.response?.data?.message ||
              error.message ||
              "Unable to fetch students.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchStudents();

    return () => {
      controller.abort();
    };
  }, [filters, debouncedSearch, page, retry]);

  // Handle Delete Student
  const handleDelete = async () => {
    if (!selectedStudent || isDeleting) return;

    const id = selectedStudent._id || selectedStudent.id;

    if (!id) {
      setDeleteError("Student ID is missing.");
      return;
    }

    setIsDeleting(true);
    setDeleteError("");

    try {
      // Send DELETE Request
      const response = await deleteStudent(id);

      if (response?.success === false) {
        throw new Error(response.message || "Failed to delete student");
      }

      // Close Confirmation Dialog
      setSelectedStudent(null);

      // Return to Previous Page if Current Page Becomes Empty
      if (students.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      }

      // Refresh Student List
      setRetry((prev) => prev + 1);
    } catch (error) {
      setDeleteError(
        error.response?.data?.message ||
          error.message ||
          "Unable to delete student.",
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
            All Students
          </h2>

          <p className="mt-1 text-sm text-text-secondary">
            Manage student records
          </p>
        </div>

        <Link
          to="/students/add"
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-hover"
        >
          <Plus size={18} />
          Add Student
        </Link>
      </div>

      {/* Table Container */}
      <div className="rounded-xl border border-border bg-surface shadow-sm">
        {/* Search and Filters */}
        <div className="flex flex-wrap items-center gap-3 border-b border-border p-5">
          {/* Search */}
          <div className="relative w-full sm:flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
            />

            <input
              type="search"
              aria-label="Search students"
              placeholder="Search students..."
              value={filters.search}
              onChange={(e) => handleFilterChange("search", e.target.value)}
              className="w-full rounded-lg border border-border py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary"
            />
          </div>

          {/* Department Filter */}
          <select
            aria-label="Filter by department"
            value={filters.department}
            onChange={(e) => handleFilterChange("department", e.target.value)}
            className={selectClass}
          >
            <option value="">All Departments</option>

            <option value="Computer Science">Computer Science</option>

            <option value="Information Technology">
              Information Technology
            </option>
          </select>

          {/* Semester Filter */}
          <select
            aria-label="Filter by semester"
            value={filters.semester}
            onChange={(e) => handleFilterChange("semester", e.target.value)}
            className={selectClass}
          >
            <option value="">All Semesters</option>

            {Array.from({ length: 8 }, (_, index) => (
              <option key={index + 1} value={index + 1}>
                Semester {index + 1}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            aria-label="Filter by status"
            value={filters.status}
            onChange={(e) => handleFilterChange("status", e.target.value)}
            className={selectClass}
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div
            role="status"
            className="flex flex-col items-center justify-center gap-3 py-16"
          >
            <LoaderCircle size={30} className="animate-spin text-primary" />

            <p className="text-sm text-text-secondary">Loading students...</p>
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
              <table className="w-full min-w-[850px] text-left text-sm">
                {/* Table Head */}
                <thead className="bg-background text-text-secondary">
                  <tr>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Roll Number</th>
                    <th className="px-6 py-4">Department</th>
                    <th className="px-6 py-4">Semester</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>

                {/* Table Body */}
                <tbody>
                  {students.map((student) => (
                    <tr
                      key={student._id || student.id || student.rollNumber}
                      className="border-b border-border transition-colors last:border-0 hover:bg-background/50"
                    >
                      <td className="whitespace-nowrap px-6 py-4 font-medium">
                        {student.name}
                      </td>

                      <td className="px-6 py-4 text-text-secondary">
                        {student.rollNumber}
                      </td>

                      <td className="px-6 py-4 text-text-secondary">
                        {student.department}
                      </td>

                      <td className="px-6 py-4">{student.semester}</td>

                      <td className="px-6 py-4">
                        <StatusBadge status={student.status} />
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {/* View Student */}
                          <Link
                            to={`/students/${student._id || student.id}`}
                            title="View student"
                            aria-label="View student"
                            className="rounded-md p-2 text-text-secondary hover:bg-background"
                          >
                            <Eye size={18} />
                          </Link>

                          {/* Edit Student */}
                          <Link
                            to={`/students/${student._id || student.id}/edit`}
                            title="Edit student"
                            aria-label="Edit student"
                            className="rounded-md p-2 text-primary hover:bg-primary/10"
                          >
                            <Pencil size={18} />
                          </Link>

                          {/* Delete Student */}
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedStudent(student);
                              setDeleteError("");
                            }}
                            title="Delete student"
                            aria-label="Delete student"
                            className="rounded-md p-2 text-danger transition-colors hover:bg-danger/10"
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
            {students.length === 0 && (
              <div className="flex flex-col items-center justify-center gap-3 px-4 py-16">
                <Users size={36} className="text-text-secondary" />

                <h3 className="font-semibold text-text-primary">
                  No students found
                </h3>

                <p className="text-center text-sm text-text-secondary">
                  Add a student or try changing your filters.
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
      {selectedStudent && (
        <ConfirmDialog
          title="Delete Student?"
          message={`Are you sure you want to delete ${selectedStudent.name}? This action may be irreversible.`}
          confirmLabel="Delete Student"
          onConfirm={handleDelete}
          onCancel={() => setSelectedStudent(null)}
          isLoading={isDeleting}
          error={deleteError}
        />
      )}
    </section>
  );
};

export default Students;
