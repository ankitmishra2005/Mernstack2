import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
  timeout: 10000
});

export const authApi = {
  register: data => api.post("/register", data),
  login: data => api.post("/login", data),
  protected: token => api.get("/protected", {
    headers: { Authorization: `Bearer ${token}` }
  })
};

export function readableError(error) {
  return error.response?.data?.message || error.message || "Something went wrong. Please try again.";
}
