import { useEffect, useRef, useId } from "react";
import { Trash2, LoaderCircle } from "lucide-react";

const ConfirmDialog = ({
  title,
  message,
  confirmLabel = "Delete",
  onConfirm,
  onCancel,
  isLoading = false,
  error = "",
}) => {
  const dialogRef = useRef(null);
  const titleId = useId();
  const messageId = useId();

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

  return (
    <dialog
      ref={dialogRef}
      role="alertdialog"
      aria-labelledby={titleId}
      aria-describedby={messageId}
      onCancel={(e) => {
        e.preventDefault();

        if (!isLoading) {
          onCancel();
        }
      }}
      className="fixed inset-0 m-auto w-[90%] max-w-md rounded-xl border border-border bg-surface p-6 shadow-xl backdrop:bg-black/40"
    >
      {/* Icon */}
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-danger/10 text-danger">
        <Trash2 size={24} />
      </div>

      {/* Dialog Content */}
      <h2 id={titleId} className="mt-4 text-xl font-semibold text-text-primary">
        {title}
      </h2>

      <p
        id={messageId}
        className="mt-2 text-sm leading-relaxed text-text-secondary"
      >
        {message}
      </p>

      {/* Error Message */}
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-danger/10 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {/* Buttons */}
      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium hover:bg-background disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={onConfirm}
          disabled={isLoading}
          className="flex items-center gap-2 rounded-lg bg-danger px-4 py-2.5 text-sm font-medium text-white hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading && <LoaderCircle size={16} className="animate-spin" />}

          {isLoading ? "Deleting..." : confirmLabel}
        </button>
      </div>
    </dialog>
  );
};

export default ConfirmDialog;
