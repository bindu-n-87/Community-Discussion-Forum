import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Attach token automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

// AUTH
export const login = (data) => API.post("/auth/login", data);
export const register = (data) => API.post("/auth/register", data);

// DISCUSSIONS
export const getDiscussions = () => API.get("/discussions");
export const createDiscussion = (data) => API.post("/discussions", data);

// COMMENTS
export const getComments = (id) => API.get(`/comments/${id}`);
export const addComment = (id, data) =>
  API.post(`/comments/${id}`, data);