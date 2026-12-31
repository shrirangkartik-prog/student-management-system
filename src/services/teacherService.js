import api from "./api";

// GET All Teachers (Paginated)
export const getTeachers = async ({ page, limit }, signal) => {
  const response = await api.get("/api/teachers", {
    params: {
      page,
      limit,
    },
    signal,
  });

  return response.data;
};

// POST Create Teacher
export const createTeacher = async (teacherData) => {
  const response = await api.post("/api/teachers", teacherData);

  return response.data;
};

// GET Teacher By ID
export const getTeacherById = async (id, signal) => {
  const response = await api.get(`/api/teachers/${encodeURIComponent(id)}`, {
    signal,
  });

  return response.data;
};

// PUT Update Teacher
export const updateTeacher = async (id, teacherData) => {
  const response = await api.put(
    `/api/teachers/${encodeURIComponent(id)}`,
    teacherData,
  );

  return response.data;
};

// DELETE Teacher
export const deleteTeacher = async (id) => {
  const response = await api.delete(`/api/teachers/${encodeURIComponent(id)}`);

  return response.data;
};

// GET All Teachers for Dropdown
export const getTeacherOptions = async (signal) => {
  const teachers = [];

  let page = 1;
  let totalPages = 1;

  const limit = 10;

  do {
    const response = await getTeachers({ page, limit }, signal);

    if (!response.success || !Array.isArray(response.data)) {
      throw new Error(response.message || "Failed to fetch teachers");
    }

    teachers.push(...response.data);

    totalPages =
      response.pagination?.totalPages ??
      Math.ceil((response.pagination?.total ?? response.data.length) / limit);

    if (response.data.length === 0) break;

    page++;
  } while (page <= totalPages);

  return teachers;
};
