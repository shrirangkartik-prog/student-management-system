import api from "./api";

export const getDashboardStats = async (signal) => {
  const response = await api.get("/api/dashboard", {
    signal,
  });

  return response.data;
};