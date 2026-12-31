const statusStyles = {
  active: "bg-success/10 text-emerald-700",
  inactive: "bg-danger/10 text-red-700",
  present: "bg-success/10 text-emerald-700",
  absent: "bg-danger/10 text-red-700",
  late: "bg-warning/15 text-amber-700",
};

const StatusBadge = ({ status }) => {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize ${
        statusStyles[status] || "bg-background text-text-secondary"
      }`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
