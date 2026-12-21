import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
  timeout: 10000
});

export const taskApi = {
  getAll: (params = {}) => api.get("/tasks", { params }),
  create: (task) => api.post("/tasks", task),
  update: (id, changes) => api.patch(`/tasks/${id}`, changes),
  remove: (id) => api.delete(`/tasks/${id}`)
};

export function getApiError(error) {
  return error.response?.data?.message || error.message || "Something went wrong. Please try again.";
}
