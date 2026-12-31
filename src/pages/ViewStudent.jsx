import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, UserRound, LoaderCircle } from "lucide-react";

import StatusBadge from "../components/StatusBadge";
import { getStudentById } from "../services/studentService";

const ViewStudent = () => {
  // Get Student ID From URL
  const { id } = useParams();

  // API States
  const [student, setStudent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Student Details
  useEffect(() => {
    const controller = new AbortController();

    const fetchStudent = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await getStudentById(id, controller.signal);

        if (!response.success || !response.data) {
          throw new Error(response.message || "Student not found");
        }

        if (!controller.signal.aborted) {
          setStudent(response.data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error.response?.data?.message ||
              error.message ||
              "Unable to fetch student details.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchStudent();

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
        <LoaderCircle size={32} className="animate-spin text-primary" />

        <p className="text-sm text-text-secondary">
          Loading student details...
        </p>
      </div>
    );
  }

  // Error State
  if (error || !student) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-border bg-surface p-6"
      >
        <p className="font-medium text-danger">
          {error || "Student not found"}
        </p>

        <Link to="/students" className="mt-4 inline-block text-sm text-primary">
          Back to Students
        </Link>
      </div>
    );
  }

  // Student Information
  const studentDetails = [
    { label: "Full Name", value: student.name },
    { label: "Email Address", value: student.email },
    { label: "Roll Number", value: student.rollNumber },
    { label: "Phone Number", value: student.phone },
    { label: "Gender", value: student.gender },
    {
      label: "Date of Birth",
      value: student.dateOfBirth?.slice(0, 10),
    },
    { label: "Department", value: student.department },
    { label: "Semester", value: student.semester },
    { label: "Address", value: student.address },
  ];

  return (
    <section className="space-y-6">
      {/* Back Button */}
      <Link
        to="/students"
        className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-primary"
      >
        <ArrowLeft size={18} />
        Back to Students
      </Link>

      {/* Student Card */}
      <div className="rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-8">
        {/* Profile Header */}
        <div className="flex flex-wrap items-center gap-4 border-b border-border pb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <UserRound size={32} />
          </div>

          <div className="flex-1">
            <h2 className="text-xl font-semibold">{student.name}</h2>

            <p className="mt-1 text-sm text-text-secondary">
              {student.rollNumber}
            </p>
          </div>

          <StatusBadge status={student.status} />
        </div>

        {/* Student Details */}
        <h3 className="mt-6 text-lg font-semibold">Student Details</h3>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {studentDetails.map((detail) => (
            <div key={detail.label} className="space-y-2">
              <p className="text-sm text-text-secondary">{detail.label}</p>

              <p className="break-words font-medium text-text-primary">
                {detail.value ?? "Not provided"}
              </p>
            </div>
          ))}
        </div>

        {/* Assigned Courses */}
        <div className="mt-8 border-t border-border pt-6">
          <h3 className="text-lg font-semibold">Assigned Courses</h3>

          <p className="mt-3 text-sm text-text-secondary">
            {student.courses?.length || 0} courses assigned
          </p>
        </div>
      </div>
    </section>
  );
};

export default ViewStudent;
