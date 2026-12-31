import api from "./api";

// GET All Courses
export const getCourses = async ({ page, limit }, signal) => {
  const response = await api.get("/api/courses", {
    params: {
      page,
      limit,
    },
    signal,
  });

  return response.data;
};
// POST Create Course
export const createCourse = async (courseData) => {
  const response = await api.post(
    "/api/courses",
    courseData
  );

  return response.data;
};
// GET Course By ID
export const getCourseById = async (id, signal) => {
  const response = await api.get(
    `/api/courses/${encodeURIComponent(id)}`,
    { signal }
  );

  return response.data;
};
// PUT Update Course
export const updateCourse = async (id, courseData) => {
  const response = await api.put(
    `/api/courses/${encodeURIComponent(id)}`,
    courseData
  );

  return response.data;
};
// DELETE Course
export const deleteCourse = async (id) => {
  const response = await api.delete(
    `/api/courses/${encodeURIComponent(id)}`
  );

  return response.data;
};
// GET All Courses for Dropdown
export const getCourseOptions = async (signal) => {
  const courses = [];

  let page = 1;
  let totalPages = 1;

  const limit = 10;

  do {
    const response = await getCourses(
      { page, limit },
      signal
    );

    if (!response.success || !Array.isArray(response.data)) {
      throw new Error(
        response.message || "Failed to fetch courses"
      );
    }

    courses.push(...response.data);

    totalPages =
      response.pagination?.totalPages ??
      Math.ceil(
        (response.pagination?.total ?? response.data.length) / limit
      );

    if (response.data.length === 0) break;

    page++;

  } while (page <= totalPages);

  return courses;
};