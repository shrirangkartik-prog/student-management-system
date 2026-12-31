import { useState } from "react";
import { useNavigate } from "react-router-dom";

import TeacherForm from "../components/TeacherForm";
import { createTeacher } from "../services/teacherService";

const AddTeacher = () => {
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Handle Teacher Creation
  const handleSubmit = async (data) => {
    setIsSubmitting(true);
    setError("");

    try {
      const response = await createTeacher(data);

      if (!response.success) {
        throw new Error(
          response.message || "Failed to create teacher"
        );
      }

      navigate("/teachers", { replace: true });

    } catch (error) {
      setError(
        error.response?.data?.message ||
        error.message ||
        "Unable to create teacher."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="space-y-6">

      <TeacherForm
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        error={error}
      />

    </section>
  );
};

export default AddTeacher;