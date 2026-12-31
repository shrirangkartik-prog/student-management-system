const AttendanceOverview = ({ data }) => {
  const present = data.presentStudents ?? 0;
  const absent = data.absentStudents ?? 0;
  const late = data.lateStudents ?? 0;

  const total = present + absent + late;

  const presentPercentage = total ? (present / total) * 100 : 0;
  const absentPercentage = total ? (absent / total) * 100 : 0;

  const chartBackground = total
    ? `conic-gradient(
        var(--color-success) 0% ${presentPercentage}%,
        var(--color-danger) ${presentPercentage}% ${
          presentPercentage + absentPercentage
        }%,
        var(--color-warning) ${presentPercentage + absentPercentage}% 100%
      )`
    : "var(--color-border)";

  const attendanceItems = [
    { name: "Present", value: present, color: "bg-success" },
    { name: "Absent", value: absent, color: "bg-danger" },
    { name: "Late", value: late, color: "bg-warning" },
  ];

  return (
    <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-text-primary">
        Attendance Overview
      </h2>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-8">
        {/* Doughnut Chart */}
        <div
          className="flex h-44 w-44 shrink-0 items-center justify-center rounded-full"
          style={{ background: chartBackground }}
        >
          <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-surface">
            <span className="text-3xl font-bold text-text-primary">
              {total}
            </span>

            <span className="text-xs text-text-secondary">Recorded</span>
          </div>
        </div>

        {/* Attendance Legend */}
        <div className="min-w-32 flex-1 space-y-5">
          {attendanceItems.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <span className={`h-3 w-3 rounded-full ${item.color}`} />

                <span className="text-sm text-text-secondary">{item.name}</span>
              </div>

              <span className="font-semibold text-text-primary">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {total === 0 && (
        <p className="mt-6 text-center text-sm text-text-secondary">
          No attendance recorded.
        </p>
      )}
    </div>
  );
};

export default AttendanceOverview;
