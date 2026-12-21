import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
  timeout: 10000
});

export const schemaApi = {
  createUser: (payload) => api.post("/users", payload),
  createPost: (payload) => api.post("/posts", payload),
  getPosts: () => api.get("/posts")
};

export function getApiError(error) {
  return error.response?.data?.message || error.message || "Request failed. Please try again.";
}
