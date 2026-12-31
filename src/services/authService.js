import api from "./api";

// POST Login
export const loginUser = async (credentials) => {
  const response = await api.post("/api/auth/login", credentials);

  return response.data;
};

// GET User Profile
export const getUserProfile = async (signal) => {
  const response = await api.get("/api/auth/profile", { signal });

  return response.data;
};

// POST Logout
export const logoutUser = async () => {
  const response = await api.post("/api/auth/logout");

  return response.data;
};
// POST Register User
export const registerUser = async (userData) => {
  const response = await api.post(
    "/api/auth/register",
    userData
  );

  return response.data;
};