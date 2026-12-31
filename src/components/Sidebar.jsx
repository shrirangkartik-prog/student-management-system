import { NavLink } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  Contact,
  BookOpen,
  CalendarCheck,
  User,
  LogOut,
  X,
} from "lucide-react";

const navigationItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Students", path: "/students", icon: Users },
  { name: "Teachers", path: "/teachers", icon: Contact },
  { name: "Courses", path: "/courses", icon: BookOpen },
  { name: "Attendance", path: "/attendance", icon: CalendarCheck },
  { name: "Profile", path: "/profile", icon: User },
];

const Sidebar = ({ isOpen, onClose, onLogout }) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-64 flex-col bg-sidebar text-sidebar-text transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
            <GraduationCap size={24} />
          </div>

          <div>
            <h1 className="text-sm font-semibold text-white">
              Student Management
            </h1>
            <p className="text-xs text-white/60">System</p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="ml-auto lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 overflow-y-auto px-3 py-6">
          {navigationItems.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={name}
              to={path}
              end={path === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-sidebar-active text-white"
                    : "text-sidebar-text hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={20} strokeWidth={1.8} />
              <span>{name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="border-t border-white/10 p-3">
          <button
            onClick={onLogout}
            disabled={!onLogout}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium hover:bg-white/10 disabled:cursor-default"
          >
            <LogOut size={20} strokeWidth={1.8} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
