import { useState } from "react";
import { Link } from "react-router-dom";

const inputClass =
  "w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10";

// Get Local Date
const getLocalDate = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const AttendanceForm = ({
  students = [],
  courses = [],
  onSubmit,
  isSubmitting = false,
  error = "",
}) => {
  // Form State
  const [formData, setFormData] = useState({
    student: "",
    course: "",
    date: getLocalDate(),
    status: "present",
    remarks: "",
  });

  // Find Selected Student
  const selectedStudent = students.find(
    (student) => (student._id || student.id) === formData.student,
  );

  // Extract Enrolled Course IDs
  const enrolledCourseIds = Array.isArray(selectedStudent?.courses)
    ? selectedStudent.courses
        .map((course) =>
          typeof course === "string" ? course : course?._id || course?.id,
        )
        .filter(Boolean)
    : null;

  // Filter Available Courses
  const availableCourses = !selectedStudent
    ? []
    : enrolledCourseIds
      ? courses.filter((course) =>
          enrolledCourseIds.includes(course._id || course.id),
        )
      : courses;

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,

      // Reset Course When Student Changes
      ...(name === "student" ? { course: "" } : {}),
    }));
  };

  // Handle Attendance Submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const payload = {
      ...formData,
      remarks: formData.remarks.trim(),
    };

    onSubmit(payload);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-8"
    >
      <h2 className="text-lg font-semibold text-text-primary">
        Attendance Information
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Student Dropdown */}
        <div className="space-y-2">
          <label htmlFor="student" className="block text-sm font-medium">
            Student <span className="text-danger">*</span>
          </label>

          <select
            id="student"
            name="student"
            value={formData.student}
            onChange={handleChange}
            className={inputClass}
            required
          >
            <option value="">Select student</option>

            {students.map((student) => (
              <option
                key={student._id || student.id}
                value={student._id || student.id}
              >
                {student.name} - {student.rollNumber}
              </option>
            ))}
          </select>
        </div>

        {/* Course Dropdown */}
        <div className="space-y-2">
          <label htmlFor="course" className="block text-sm font-medium">
            Course <span className="text-danger">*</span>
          </label>

          <select
            id="course"
            name="course"
            value={formData.course}
            onChange={handleChange}
            disabled={!formData.student}
            className={`${inputClass} disabled:bg-background`}
            required
          >
            <option value="">
              {formData.student ? "Select course" : "Select student first"}
            </option>

            {availableCourses.map((course) => (
              <option
                key={course._id || course.id}
                value={course._id || course.id}
              >
                {course.title} - {course.code}
              </option>
            ))}
          </select>

          {formData.student && availableCourses.length === 0 && (
            <p className="text-xs text-danger">
              No courses available for this student.
            </p>
          )}
        </div>

        {/* Attendance Date */}
        <div className="space-y-2">
          <label htmlFor="date" className="block text-sm font-medium">
            Date <span className="text-danger">*</span>
          </label>

          <input
            id="date"
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>

        {/* Attendance Status */}
        <div className="space-y-2">
          <label htmlFor="status" className="block text-sm font-medium">
            Attendance Status
          </label>

          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="present">Present</option>
            <option value="absent">Absent</option>
            <option value="late">Late</option>
          </select>
        </div>

        {/* Remarks */}
        <div className="space-y-2 md:col-span-2">
          <label htmlFor="remarks" className="block text-sm font-medium">
            Remarks
          </label>

          <textarea
            id="remarks"
            name="remarks"
            rows={4}
            value={formData.remarks}
            onChange={handleChange}
            placeholder="Enter remarks, if any"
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
          to="/attendance"
          className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium hover:bg-background"
        >
          Cancel
        </Link>

        <button
          type="submit"
          disabled={isSubmitting || !formData.course}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Saving..." : "Mark Attendance"}
        </button>
      </div>
    </form>
  );
};

export default AttendanceForm;
