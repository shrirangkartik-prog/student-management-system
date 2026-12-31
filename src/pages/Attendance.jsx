import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  Plus,
  CalendarCheck,
  Pencil,
  Trash2,
  LoaderCircle,
} from "lucide-react";

import StatusBadge from "../components/StatusBadge";
import Pagination from "../components/Pagination";
import ConfirmDialog from "../components/ConfirmDialog";
import EditAttendanceDialog from "../components/EditAttendanceDialog";

import {
  getAttendance,
  updateAttendance,
  deleteAttendance,
} from "../services/attendanceService";

// Get Local Date
const getLocalDate = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const Attendance = () => {
  const location = useLocation();

  // Attendance Data State
  const [attendance, setAttendance] = useState([]);
  const [total, setTotal] = useState(0);

  // API States
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  // Edit States
  const [editingRecord, setEditingRecord] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [editError, setEditError] = useState("");

  // Delete States
  const [deletingRecord, setDeletingRecord] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Date Filter
  const [date, setDate] = useState(
    () => location.state?.date || getLocalDate(),
  );

  // Pagination
  const [page, setPage] = useState(1);
  const limit = 20;

  // Fetch Attendance
  useEffect(() => {
    const controller = new AbortController();

    const fetchAttendance = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await getAttendance(
          { date, page, limit },
          controller.signal,
        );

        if (
          !response.success ||
          !Array.isArray(response.data) ||
          typeof response.pagination?.total !== "number"
        ) {
          throw new Error(response.message || "Failed to fetch attendance");
        }

        if (!controller.signal.aborted) {
          setAttendance(response.data);
          setTotal(response.pagination.total);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error.response?.data?.message ||
              error.message ||
              "Unable to fetch attendance.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchAttendance();

    return () => {
      controller.abort();
    };
  }, [date, page, retry]);

  // Handle Update
  const handleUpdate = async (data) => {
    if (!editingRecord || isUpdating) return;

    const id = editingRecord._id || editingRecord.id;

    if (!id) {
      setEditError("Attendance ID is missing.");
      return;
    }

    setIsUpdating(true);
    setEditError("");

    try {
      const response = await updateAttendance(id, data);

      if (response?.success === false) {
        throw new Error(response.message || "Failed to update attendance");
      }

      setEditingRecord(null);
      setRetry((prev) => prev + 1);
    } catch (error) {
      setEditError(
        error.response?.data?.message ||
          error.message ||
          "Unable to update attendance.",
      );
    } finally {
      setIsUpdating(false);
    }
  };

  // Handle Delete
  const handleDelete = async () => {
    if (!deletingRecord || isDeleting) return;

    const id = deletingRecord._id || deletingRecord.id;

    if (!id) {
      setDeleteError("Attendance ID is missing.");
      return;
    }

    setIsDeleting(true);
    setDeleteError("");

    try {
      const response = await deleteAttendance(id);

      if (response?.success === false) {
        throw new Error(response.message || "Failed to delete attendance");
      }

      setDeletingRecord(null);

      if (attendance.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      }

      setRetry((prev) => prev + 1);
    } catch (error) {
      setDeleteError(
        error.response?.data?.message ||
          error.message ||
          "Unable to delete attendance.",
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
            Attendance Records
          </h2>

          <p className="mt-1 text-sm text-text-secondary">
            Manage student attendance
          </p>
        </div>

        <Link
          to="/attendance/mark"
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-hover"
        >
          <Plus size={18} />
          Mark Attendance
        </Link>
      </div>

      {/* Table Container */}
      <div className="rounded-xl border border-border bg-surface shadow-sm">
        {/* Date Filter */}
        <div className="flex flex-wrap items-center gap-4 border-b border-border p-5">
          <label
            htmlFor="attendanceDate"
            className="text-sm font-medium text-text-primary"
          >
            Attendance Date
          </label>

          <input
            id="attendanceDate"
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-border bg-surface px-4 py-2.5 text-sm outline-none focus:border-primary"
          />
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div
            role="status"
            className="flex flex-col items-center justify-center gap-3 py-16"
          >
            <LoaderCircle size={30} className="animate-spin text-primary" />

            <p className="text-sm text-text-secondary">
              Loading attendance records...
            </p>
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
                    <th className="px-6 py-4">Student</th>
                    <th className="px-6 py-4">Course</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Remarks</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {attendance.map((record) => (
                    <tr
                      key={record._id || record.id}
                      className="border-b border-border transition-colors last:border-0 hover:bg-background/50"
                    >
                      {/* Student */}
                      <td className="whitespace-nowrap px-6 py-4">
                        <p className="font-medium text-text-primary">
                          {record.student?.name ||
                            "Student details unavailable"}
                        </p>

                        <p className="mt-1 text-xs text-text-secondary">
                          {record.student?.rollNumber}
                        </p>
                      </td>

                      {/* Course */}
                      <td className="px-6 py-4 text-text-secondary">
                        {record.course?.title || "Course details unavailable"}
                      </td>

                      {/* Date */}
                      <td className="whitespace-nowrap px-6 py-4 text-text-secondary">
                        {record.date?.slice(0, 10) || "—"}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <StatusBadge status={record.status} />
                      </td>

                      {/* Remarks */}
                      <td className="px-6 py-4 text-text-secondary">
                        {record.remarks || "—"}
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {/* Edit Attendance */}
                          <button
                            type="button"
                            onClick={() => {
                              setEditingRecord(record);
                              setEditError("");
                            }}
                            title="Edit attendance"
                            aria-label="Edit attendance"
                            className="rounded-md p-2 text-primary hover:bg-primary/10"
                          >
                            <Pencil size={18} />
                          </button>

                          {/* Delete Attendance */}
                          <button
                            type="button"
                            onClick={() => {
                              setDeletingRecord(record);
                              setDeleteError("");
                            }}
                            title="Delete attendance"
                            aria-label="Delete attendance"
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
            {attendance.length === 0 && (
              <div className="flex flex-col items-center justify-center gap-3 px-4 py-16">
                <CalendarCheck size={36} className="text-text-secondary" />

                <h3 className="font-semibold text-text-primary">
                  No attendance records found
                </h3>

                <p className="text-center text-sm text-text-secondary">
                  Mark attendance or select another date.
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

      {/* Edit Attendance Dialog */}
      {editingRecord && (
        <EditAttendanceDialog
          record={editingRecord}
          onSubmit={handleUpdate}
          onCancel={() => setEditingRecord(null)}
          isSubmitting={isUpdating}
          error={editError}
        />
      )}

      {/* Delete Confirmation Dialog */}
      {deletingRecord && (
        <ConfirmDialog
          title="Delete Attendance?"
          message="Are you sure you want to delete this attendance record? This action may be irreversible."
          confirmLabel="Delete Attendance"
          onConfirm={handleDelete}
          onCancel={() => setDeletingRecord(null)}
          isLoading={isDeleting}
          error={deleteError}
        />
      )}
    </section>
  );
};

export default Attendance;
