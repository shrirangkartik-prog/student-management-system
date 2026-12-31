import { useOutletContext } from "react-router-dom";
import { UserRound, LoaderCircle } from "lucide-react";

// Format Profile Dates
const formatDate = (value) => {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not available";
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const Profile = () => {
  const { user, isProfileLoading, profileError, retryProfile } =
    useOutletContext();

  // Loading State
  if (isProfileLoading) {
    return (
      <div
        role="status"
        className="flex min-h-[50vh] flex-col items-center justify-center gap-3"
      >
        <LoaderCircle size={32} className="animate-spin text-primary" />

        <p className="text-sm text-text-secondary">Loading profile...</p>
      </div>
    );
  }

  // Error State
  if (profileError || !user) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-border bg-surface p-6"
      >
        <p className="font-medium text-danger">
          {profileError || "Profile unavailable"}
        </p>

        <button
          onClick={retryProfile}
          className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  const profileDetails = [
    { label: "Full Name", value: user.name },
    { label: "Email Address", value: user.email },
    { label: "Role", value: user.role },
    {
      label: "Account Created",
      value: formatDate(user.createdAt),
    },
    {
      label: "Last Updated",
      value: formatDate(user.updatedAt),
    },
  ];

  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-8">
        {/* Profile Header */}
        <div className="flex flex-wrap items-center gap-5 border-b border-border pb-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
            <UserRound size={40} />
          </div>

          <div className="flex-1">
            <h2 className="text-xl font-semibold text-text-primary">
              {user.name}
            </h2>

            <p className="mt-1 text-sm text-text-secondary">{user.email}</p>
          </div>

          <span className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium capitalize text-sidebar">
            {user.role}
          </span>
        </div>

        {/* Profile Information */}
        <h3 className="mt-6 text-lg font-semibold">Account Information</h3>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {profileDetails.map((detail) => (
            <div key={detail.label} className="space-y-2">
              <p className="text-sm text-text-secondary">{detail.label}</p>

              <p className="break-words font-medium text-text-primary">
                {detail.value ?? "Not provided"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Profile;
