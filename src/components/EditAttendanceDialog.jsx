import { useEffect, useRef, useId, useState } from "react";
import { LoaderCircle } from "lucide-react";

const EditAttendanceDialog = ({
  record,
  onSubmit,
  onCancel,
  isSubmitting = false,
  error = "",
}) => {
  const dialogRef = useRef(null);
  const titleId = useId();

  const [formData, setFormData] = useState({
    status: record.status ?? "present",
    remarks: record.remarks ?? "",
  });

  // Open Modal
  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle Submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    onSubmit({
      status: formData.status,
      remarks: formData.remarks.trim(),
    });
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();

        if (!isSubmitting) {
          onCancel();
        }
      }}
      className="fixed inset-0 m-auto w-[90%] max-w-md rounded-xl border border-border bg-surface p-6 shadow-xl backdrop:bg-black/40"
    >
      <h2 id={titleId} className="text-xl font-semibold text-text-primary">
        Edit Attendance
      </h2>

      {/* Record Information */}
      <div className="mt-4 rounded-lg bg-background p-4">
        <p className="font-medium">{record.student?.name || "Student"}</p>

        <p className="mt-1 text-sm text-text-secondary">
          {record.course?.title || "Course"}
        </p>

        <p className="mt-1 text-xs text-text-secondary">
          {record.date?.slice(0, 10)}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-5">
        {/* Status */}
        <div className="space-y-2">
          <label htmlFor="editStatus" className="block text-sm font-medium">
            Attendance Status
          </label>

          <select
            id="editStatus"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm outline-none focus:border-primary"
          >
            <option value="present">Present</option>
            <option value="absent">Absent</option>
            <option value="late">Late</option>
          </select>
        </div>

        {/* Remarks */}
        <div className="space-y-2">
          <label htmlFor="editRemarks" className="block text-sm font-medium">
            Remarks
          </label>

          <textarea
            id="editRemarks"
            name="remarks"
            rows={3}
            value={formData.remarks}
            onChange={handleChange}
            className="w-full rounded-lg border border-border px-4 py-2.5 text-sm outline-none focus:border-primary"
          />
        </div>

        {/* API Error */}
        {error && (
          <p
            role="alert"
            className="rounded-lg bg-danger/10 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium hover:bg-background"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-60"
          >
            {isSubmitting && (
              <LoaderCircle size={16} className="animate-spin" />
            )}

            {isSubmitting ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </dialog>
  );
};

export default EditAttendanceDialog;
