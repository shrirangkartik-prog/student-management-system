import { useState } from "react";
import { Link } from "react-router-dom";

const inputClass =
  "w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10";

const inputFields = [
  {
    label: "Full Name",
    name: "name",
    type: "text",
    placeholder: "Enter teacher name",
    required: true,
  },
  {
    label: "Email Address",
    name: "email",
    type: "email",
    placeholder: "Enter email address",
    required: true,
  },
  {
    label: "Phone Number",
    name: "phone",
    type: "tel",
    placeholder: "Enter phone number",
  },
  {
    label: "Subject",
    name: "subject",
    type: "text",
    placeholder: "Enter subject",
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
    label: "Qualification",
    name: "qualification",
    type: "text",
    placeholder: "Enter qualification",
  },
  {
    label: "Experience (Years)",
    name: "experienceYears",
    type: "number",
    placeholder: "Enter years of experience",
    min: 0,
    step: 1,
    required: true,
  },
];

const TeacherForm = ({
  onSubmit,
  initialValues = {},
  submitLabel = "Add Teacher",
  isSubmitting = false,
  error = "",
}) => {
  // Initialize Form Data
  const [formData, setFormData] = useState(() => ({
    name: initialValues.name ?? "",
    email: initialValues.email ?? "",
    phone: initialValues.phone ?? "",
    subject: initialValues.subject ?? "",
    department: initialValues.department ?? "",
    qualification: initialValues.qualification ?? "",
    experienceYears: String(initialValues.experienceYears ?? ""),
    status: initialValues.status ?? "active",
  }));

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Prepare API Payload
  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      subject: formData.subject.trim(),
      department: formData.department.trim(),
      qualification: formData.qualification.trim(),
      experienceYears: Number(formData.experienceYears),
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
        Teacher Information
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">

        {/* Input Fields */}
        {inputFields.map((field) => (
          <div key={field.name} className="space-y-2">

            <label
              htmlFor={field.name}
              className="block text-sm font-medium"
            >
              {field.label}

              {field.required && (
                <span className="ml-1 text-danger">*</span>
              )}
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

        {/* Status */}
        <div className="space-y-2">

          <label
            htmlFor="status"
            className="block text-sm font-medium"
          >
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
          to="/teachers"
          className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium hover:bg-background"
        >
          Cancel
        </Link>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Saving..." : submitLabel}
        </button>

      </div>

    </form>
  );
};

export default TeacherForm;