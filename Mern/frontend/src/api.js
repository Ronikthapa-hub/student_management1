import axios from "axios";

// backend url  ->  .env  VITE_API_URL=http://localhost:8000
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
});

// send the login token with every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("sms_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// token expired / invalid -> back to login
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const publicPage =
      ["/login", "/signup", "/forgot-password"].includes(window.location.pathname) ||
      window.location.pathname.startsWith("/reset-password");
    if (err.response?.status === 401 && !publicPage) {
      localStorage.removeItem("sms_token");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  },
);

// backend always answers { success, message, result }
export const errMsg = (err) =>
  err.response?.data?.message || err.message || "Something went wrong";

export default api;
