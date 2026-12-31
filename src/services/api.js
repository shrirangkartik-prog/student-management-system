import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 30000,
});

const publicEndpoints = ["/api/auth/login", "/api/auth/register"];

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("token");

    if (token && !publicEndpoints.includes(config.url)) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response Interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url;

    if (
      status === 401 &&
      !publicEndpoints.includes(url) &&
      url !== "/api/auth/logout"
    ) {
      sessionStorage.removeItem("token");

      if (window.location.pathname !== "/auth") {
        window.location.replace("/auth");
      }
    }

    return Promise.reject(error);
  },
);

export default api;
