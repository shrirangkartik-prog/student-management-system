import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { LoaderCircle, ArrowLeft } from "lucide-react";

import TeacherForm from "../components/TeacherForm";

import { getTeacherById, updateTeacher } from "../services/teacherService";

const EditTeacher = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Teacher State
  const [teacher, setTeacher] = useState(null);

  // API States
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [submitError, setSubmitError] = useState("");

  // Fetch Existing Teacher Details
  useEffect(() => {
    const controller = new AbortController();

    const fetchTeacher = async () => {
      setIsLoading(true);
      setLoadError("");

      try {
        const response = await getTeacherById(id, controller.signal);

        if (!response.success || !response.data) {
          throw new Error(response.message || "Teacher not found");
        }

        if (!controller.signal.aborted) {
          setTeacher(response.data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setLoadError(
            error.response?.data?.message ||
              error.message ||
              "Unable to fetch teacher details.",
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

  // Handle Teacher Update
  const handleSubmit = async (data) => {
    setSubmitError("");

    // Prepare Only Changed Fields
    const updatedData = Object.fromEntries(
      Object.entries(data).filter(
        ([key, value]) => String(value ?? "") !== String(teacher[key] ?? ""),
      ),
    );

    // Skip API Request If Nothing Changed
    if (Object.keys(updatedData).length === 0) {
      navigate(`/teachers/${id}`, { replace: true });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await updateTeacher(id, updatedData);

      if (!response.success) {
        throw new Error(response.message || "Failed to update teacher");
      }

      // Navigate to Updated Teacher Details
      navigate(`/teachers/${id}`, {
        replace: true,
      });
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
          error.message ||
          "Unable to update teacher.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Loading State
  if (isLoading) {
    return (
      <div
        role="status"
        className="flex min-h-[50vh] flex-col items-center justify-center gap-3"
      >
        <LoaderCircle size={32} className="animate-spin text-primary" />

        <p className="text-sm text-text-secondary">
          Loading teacher information...
        </p>
      </div>
    );
  }

  // Error State
  if (loadError || !teacher) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-border bg-surface p-6"
      >
        <p className="font-medium text-danger">
          {loadError || "Teacher not found"}
        </p>

        <Link to="/teachers" className="mt-4 inline-block text-sm text-primary">
          Back to Teachers
        </Link>
      </div>
    );
  }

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

      {/* Reusable Teacher Form */}
      <TeacherForm
        key={id}
        initialValues={teacher}
        onSubmit={handleSubmit}
        submitLabel="Save Changes"
        isSubmitting={isSubmitting}
        error={submitError}
      />
    </section>
  );
};

export default EditTeacher;
