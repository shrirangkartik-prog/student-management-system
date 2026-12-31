import api from "./api";

// GET All Students
export const getStudents = async (filters, signal) => {
  const response = await api.get("/api/students", {
    params: {
      search: filters.search?.trim() || undefined,
      department: filters.department || undefined,
      semester: filters.semester || undefined,
      status: filters.status || undefined,
      page: filters.page,
      limit: filters.limit,
    },
    signal,
  });

  return response.data;
};

// POST Create Student
export const createStudent = async (studentData) => {
  const response = await api.post("/api/students", studentData);

  return response.data;
};

// GET Student By ID
export const getStudentById = async (id, signal) => {
  const response = await api.get(`/api/students/${encodeURIComponent(id)}`, {
    signal,
  });

  return response.data;
};

// PUT Update Student
export const updateStudent = async (id, studentData) => {
  const response = await api.put(
    `/api/students/${encodeURIComponent(id)}`,
    studentData,
  );

  return response.data;
};

// DELETE Student
export const deleteStudent = async (id) => {
  const response = await api.delete(`/api/students/${encodeURIComponent(id)}`);

  return response.data;
};

// GET All Students for Dropdown
export const getStudentOptions = async (signal) => {
  const students = [];

  let page = 1;
  let totalPages = 1;

  const limit = 10;

  do {
    const response = await getStudents(
      {
        search: "",
        department: "",
        semester: "",
        status: "",
        page,
        limit,
      },
      signal,
    );

    if (!response.success || !Array.isArray(response.data)) {
      throw new Error(response.message || "Failed to fetch students");
    }

    students.push(...response.data);

    totalPages =
      response.pagination?.totalPages ??
      Math.ceil((response.pagination?.total ?? response.data.length) / limit);

    if (response.data.length === 0) break;

    page++;
  } while (page <= totalPages);

  return students;
};
