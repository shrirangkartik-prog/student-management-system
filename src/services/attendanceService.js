import api from "./api";

// GET Attendance Records
export const getAttendance = async ({ date, page, limit }, signal) => {
  const response = await api.get("/api/attendance", {
    params: {
      date: date || undefined,
      page,
      limit,
    },
    signal,
  });

  return response.data;
};

// POST Mark Attendance
export const markAttendance = async (attendanceData) => {
  const response = await api.post("/api/attendance", attendanceData);

  return response.data;
};

// PUT Update Attendance
export const updateAttendance = async (id, attendanceData) => {
  const response = await api.put(
    `/api/attendance/${encodeURIComponent(id)}`,
    attendanceData,
  );

  return response.data;
};

// DELETE Attendance
export const deleteAttendance = async (id) => {
  const response = await api.delete(
    `/api/attendance/${encodeURIComponent(id)}`,
  );

  return response.data;
};
