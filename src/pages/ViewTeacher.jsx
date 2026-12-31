import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  LoaderCircle,
} from "lucide-react";

import StatusBadge from "../components/StatusBadge";
import { getTeacherById } from "../services/teacherService";

const ViewTeacher = () => {
  const { id } = useParams();

  // API States
  const [teacher, setTeacher] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Teacher Details
  useEffect(() => {
    const controller = new AbortController();

    const fetchTeacher = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await getTeacherById(
          id,
          controller.signal
        );

        if (!response.success || !response.data) {
          throw new Error(
            response.message || "Teacher not found"
          );
        }

        if (!controller.signal.aborted) {
          setTeacher(response.data);
        }

      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error.response?.data?.message ||
            error.message ||
            "Unable to fetch teacher details."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchTeacher();

    return () => {
      controller.abort();
    };
  }, [id]);

  // Loading State
  if (isLoading) {
    return (
      <div
        role="status"
        className="flex min-h-[50vh] flex-col items-center justify-center gap-3"
      >
        <LoaderCircle
          size={32}
          className="animate-spin text-primary"
        />

        <p className="text-sm text-text-secondary">
          Loading teacher details...
        </p>
      </div>
    );
  }

  // Error State
  if (error || !teacher) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-border bg-surface p-6"
      >
        <p className="font-medium text-danger">
          {error || "Teacher not found"}
        </p>

        <Link
          to="/teachers"
          className="mt-4 inline-block text-sm text-primary"
        >
          Back to Teachers
        </Link>
      </div>
    );
  }

  // Teacher Information
  const teacherDetails = [
    { label: "Full Name", value: teacher.name },
    { label: "Email Address", value: teacher.email },
    { label: "Phone Number", value: teacher.phone },
    { label: "Subject", value: teacher.subject },
    { label: "Department", value: teacher.department },
    { label: "Qualification", value: teacher.qualification },
    {
      label: "Experience",
      value:
        teacher.experienceYears != null
          ? `${teacher.experienceYears} years`
          : null,
    },
  ];

  return (
    <section className="space-y-6">

      {/* Back Button */}
      <Link
        to="/teachers"
        className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-primary"
      >
        <ArrowLeft size={18} />
        Back to Teachers
      </Link>

      {/* Teacher Details Card */}
      <div className="rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-8">

        {/* Profile Header */}
        <div className="flex flex-wrap items-center gap-4 border-b border-border pb-6">

          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <UserRound size={32} />
          </div>

          <div className="flex-1">

            <h2 className="text-xl font-semibold">
              {teacher.name}
            </h2>

            <p className="mt-1 text-sm text-text-secondary">
              {teacher.department}
            </p>

          </div>

          <StatusBadge status={teacher.status} />

        </div>

        {/* Teacher Information */}
        <h3 className="mt-6 text-lg font-semibold">
          Teacher Details
        </h3>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {teacherDetails.map((detail) => (
            <div key={detail.label} className="space-y-2">

              <p className="text-sm text-text-secondary">
                {detail.label}
              </p>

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

export default ViewTeacher;