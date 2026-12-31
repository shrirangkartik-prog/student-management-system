import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

const initialFormData = {
  name: "",
  email: "",
  rollNumber: "",
  phone: "",
  gender: "",
  dateOfBirth: "",
  address: "",
  department: "",
  semester: "",
  courses: [],
  status: "active",
};

const inputClass =
  "w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10";

const inputFields = [
  {
    label: "Full Name",
    name: "name",
    type: "text",
    placeholder: "Enter student name",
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
    label: "Roll Number",
    name: "rollNumber",
    type: "text",
    placeholder: "Enter roll number",
    required: true,
  },
  {
    label: "Phone Number",
    name: "phone",
    type: "tel",
    placeholder: "Enter phone number",
  },
  {
    label: "Date of Birth",
    name: "dateOfBirth",
    type: "date",
  },
];

const StudentForm = ({
  onSubmit,
  courses = [],
  initialValues = {},
  submitLabel = "Add Student",
  isSubmitting = false,
  error = "",
}) => {
  // Initialize Empty or Existing Form Data
  const [formData, setFormData] = useState(() => ({
    ...initialFormData,

    name: initialValues.name ?? "",
    email: initialValues.email ?? "",
    rollNumber: initialValues.rollNumber ?? "",
    phone: initialValues.phone ?? "",
    gender: initialValues.gender ?? "",
    dateOfBirth: initialValues.dateOfBirth?.slice(0, 10) ?? "",
    address: initialValues.address ?? "",
    department: initialValues.department ?? "",
    semester: String(initialValues.semester ?? ""),
    status: initialValues.status ?? "active",

    courses: Array.isArray(initialValues.courses)
      ? initialValues.courses
          .map((course) =>
            typeof course === "string" ? course : course?._id || course?.id,
          )
          .filter(Boolean)
      : [],
  }));

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle Multiple Course Selection
  const handleCourseChange = (e) => {
    const selectedCourses = Array.from(
      e.target.selectedOptions,
      (option) => option.value,
    );

    setFormData((prev) => ({
      ...prev,
      courses: selectedCourses,
    }));
  };

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const payload = {
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim(),
      rollNumber: formData.rollNumber.trim(),
      semester: Number(formData.semester),
    };

    onSubmit(payload);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-8"
    >
      <h2 className="text-lg font-semibold text-text-primary">
        Student Information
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
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              required={field.required}
              value={formData[field.name]}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        ))}

        {/* Gender */}
        <div className="space-y-2">
          <label htmlFor="gender" className="block text-sm font-medium">
            Gender
          </label>

          <select
            id="gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Department */}
        <div className="space-y-2">
          <label htmlFor="department" className="block text-sm font-medium">
            Department <span className="text-danger">*</span>
          </label>

          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            className={inputClass}
            required
          >
            <option value="">Select department</option>

            <option value="Computer Science">Computer Science</option>

            <option value="Information Technology">
              Information Technology
            </option>

            {formData.department &&
              !["Computer Science", "Information Technology"].includes(
                formData.department,
              ) && (
                <option value={formData.department}>
                  {formData.department}
                </option>
              )}
          </select>
        </div>

        {/* Semester */}
        <div className="space-y-2">
          <label htmlFor="semester" className="block text-sm font-medium">
            Semester <span className="text-danger">*</span>
          </label>

          <select
            id="semester"
            name="semester"
            value={formData.semester}
            onChange={handleChange}
            className={inputClass}
            required
          >
            <option value="">Select semester</option>

            {Array.from({ length: 8 }, (_, index) => (
              <option key={index + 1} value={index + 1}>
                Semester {index + 1}
              </option>
            ))}
          </select>
        </div>

        {/* Courses */}
        <div className="space-y-2">
          <p className="text-sm font-medium">Courses</p>

          <details className="group relative">
            {/* Dropdown Button */}
            <summary
              className={`${inputClass} flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden`}
            >
              <span>
                {formData.courses.length === 0
                  ? "Select courses"
                  : `${formData.courses.length} course(s) selected`}
              </span>

              <ChevronDown
                size={16}
                className="text-text-secondary transition-transform group-open:rotate-180"
              />
            </summary>

            {/* Dropdown Options */}
            <div className="absolute left-0 right-0 z-30 mt-2 max-h-56 overflow-y-auto rounded-lg border border-border bg-surface p-2 shadow-lg">
              {courses.length === 0 && (
                <p className="p-3 text-sm text-text-secondary">
                  No courses available
                </p>
              )}

              {courses.map((course) => {
                const id = course._id || course.id;

                return (
                  <label
                    key={id}
                    className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm hover:bg-background"
                  >
                    <input
                      type="checkbox"
                      checked={formData.courses.includes(id)}
                      onChange={(e) => {
                        const checked = e.target.checked;

                        setFormData((prev) => ({
                          ...prev,
                          courses: checked
                            ? [...prev.courses, id]
                            : prev.courses.filter(
                                (courseId) => courseId !== id,
                              ),
                        }));
                      }}
                      className="h-4 w-4 accent-primary"
                    />

                    <span>
                      {course.title} ({course.code})
                    </span>
                  </label>
                );
              })}
            </div>
          </details>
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

        {/* Address */}
        <div className="space-y-2 md:col-span-2">
          <label htmlFor="address" className="block text-sm font-medium">
            Address
          </label>

          <textarea
            id="address"
            name="address"
            rows={4}
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter student address"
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
          to="/students"
          className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium hover:bg-background"
        >
          Cancel
        </Link>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default StudentForm;
