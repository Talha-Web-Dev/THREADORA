
import axios from "axios";

const api = axios.create({
  // A production build must use its configured API URL or a same-origin /api
  // proxy; localhost only exists on the visitor's own device.
  baseURL:
    import.meta.env.VITE_API_URL ||
    (import.meta.env.DEV ? "http://localhost:5000/api" : "/api"),
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
