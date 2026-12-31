const colorVariants = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  danger: "bg-danger/10 text-danger",
  warning: "bg-warning/15 text-warning",
};

const StatCard = ({ title, value, icon: Icon, variant = "primary" }) => {
  return (
    <div className="rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-6">
      {/* Icon */}
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-lg ${colorVariants[variant]}`}
      >
        <Icon size={24} strokeWidth={1.8} />
      </div>

      {/* Card Information */}
      <div className="mt-4">
        <p className="text-sm font-medium text-text-secondary">{title}</p>

        <h3 className="mt-2 text-3xl font-bold text-text-primary">{value}</h3>
      </div>
    </div>
  );
};

export default StatCard;
