import { useState } from "react";
import { Link } from "react-router-dom";

const inputClass =
  "w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10";

const inputFields = [
  {
    label: "Course Title",
    name: "title",
    type: "text",
    placeholder: "Enter course title",
    required: true,
  },
  {
    label: "Course Code",
    name: "code",
    type: "text",
    placeholder: "Enter course code",
    required: true,
  },
  {
    label: "Department",
    name: "department",
    type: "text",
    placeholder: "Enter department",
    required: true,
  },
  {
    label: "Credits",
    name: "credits",
    type: "number",
    placeholder: "Enter credits",
    min: 0,
    step: 1,
    required: true,
  },
];

const CourseForm = ({
  onSubmit,
  teachers = [],
  initialValues = {},
  submitLabel = "Add Course",
  isSubmitting = false,
  error = "",
}) => {
  // Initialize Form Data
  const [formData, setFormData] = useState(() => ({
    title: initialValues.title ?? "",
    code: initialValues.code ?? "",
    description: initialValues.description ?? "",
    credits: String(initialValues.credits ?? ""),
    department: initialValues.department ?? "",
    teacher:
      typeof initialValues.teacher === "string"
        ? initialValues.teacher
        : initialValues.teacher?._id || initialValues.teacher?.id || "",
    status: initialValues.status ?? "active",
  }));

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const payload = {
      title: formData.title.trim(),
      code: formData.code.trim(),
      description: formData.description.trim(),
      credits: Number(formData.credits),
      department: formData.department.trim(),
      teacher: formData.teacher,
      status: formData.status,
    };

    onSubmit(payload);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-8"
    >
      <h2 className="text-lg font-semibold text-text-primary">
        Course Information
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Input Fields */}
        {inputFields.map((field) => (
          <div key={field.name} className="space-y-2">
            <label htmlFor={field.name} className="block text-sm font-medium">
              {field.label}

              {field.required && <span className="ml-1 text-danger">*</span>}
            </label>

            <input
              id={field.name}
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
              required={field.required}
              min={field.min}
              step={field.step}
              value={formData[field.name]}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        ))}

        {/* Dynamic Teacher Dropdown */}
        <div className="space-y-2">
          <label htmlFor="teacher" className="block text-sm font-medium">
            Assign Teacher <span className="text-danger">*</span>
          </label>

          <select
            id="teacher"
            name="teacher"
            value={formData.teacher}
            onChange={handleChange}
            required
            className={inputClass}
          >
            <option value="">Select teacher</option>

            {teachers.map((teacher) => (
              <option
                key={teacher._id || teacher.id}
                value={teacher._id || teacher.id}
              >
                {teacher.name} - {teacher.department}
              </option>
            ))}
          </select>

          {teachers.length === 0 && (
            <p className="text-xs text-danger">
              No teachers available. Add a teacher first.
            </p>
          )}
        </div>

        {/* Status */}
        <div className="space-y-2">
          <label htmlFor="status" className="block text-sm font-medium">
            Status
          </label>

          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        {/* Description */}
        <div className="space-y-2 md:col-span-2">
          <label htmlFor="description" className="block text-sm font-medium">
            Description
          </label>

          <textarea
            id="description"
            name="description"
            rows={4}
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter course description"
            className={`${inputClass} resize-y`}
          />
        </div>
      </div>

      {/* API Error */}
      {error && (
        <div
          role="alert"
          className="mt-6 rounded-lg border border-danger/20 bg-danger/10 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {/* Form Buttons */}
      <div className="mt-8 flex justify-end gap-3 border-t border-border pt-6">
        <Link
          to="/courses"
          className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium hover:bg-background"
        >
          Cancel
        </Link>

        <button
          type="submit"
          disabled={isSubmitting || teachers.length === 0}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default CourseForm;
