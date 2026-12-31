import { Menu, UserRound } from "lucide-react";
import { Link } from "react-router-dom";

const Header = ({ title, user, isProfileLoading, onMenuClick }) => {
  return (
    <header className="sticky top-0 z-30 flex h-18 items-center justify-between border-b border-border bg-surface px-4 sm:px-6 lg:px-8">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="rounded-lg p-2 text-text-primary hover:bg-background lg:hidden"
        >
          <Menu size={24} />
        </button>

        <h1 className="text-xl font-semibold text-text-primary sm:text-2xl">
          {title}
        </h1>
      </div>

      {/* Profile Link */}
      <Link
        to="/profile"
        className="flex items-center gap-3 rounded-lg p-2 hover:bg-background"
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <UserRound size={22} />
        </div>

        {/* Actual User Details */}
        <div className="hidden sm:block">
          <p className="max-w-40 truncate text-sm font-semibold text-text-primary">
            {isProfileLoading ? "Loading..." : user?.name || "My Account"}
          </p>

          <p className="text-xs capitalize text-text-secondary">
            {user?.role || "Profile"}
          </p>
        </div>
      </Link>
    </header>
  );
};

export default Header;
