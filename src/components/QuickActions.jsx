import { Link } from "react-router-dom";
import {
  Users,
  Contact,
  BookOpen,
  CalendarCheck,
  ChevronRight,
} from "lucide-react";

const actions = [
  {
    title: "Manage Students",
    path: "/students",
    icon: Users,
  },
  {
    title: "Manage Teachers",
    path: "/teachers",
    icon: Contact,
  },
  {
    title: "Manage Courses",
    path: "/courses",
    icon: BookOpen,
  },
  {
    title: "View Attendance",
    path: "/attendance",
    icon: CalendarCheck,
  },
];

const QuickActions = () => {
  return (
    <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-text-primary">Quick Actions</h2>

      <div className="mt-5 space-y-3">
        {actions.map(({ title, path, icon: Icon }) => (
          <Link
            key={title}
            to={path}
            className="group flex items-center gap-3 rounded-lg border border-border p-3 transition-colors duration-200 hover:border-primary/30 hover:bg-primary/5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon size={20} strokeWidth={1.8} />
            </div>

            <span className="flex-1 text-sm font-medium text-text-primary">
              {title}
            </span>

            <ChevronRight
              size={18}
              className="text-text-secondary group-hover:text-primary"
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
