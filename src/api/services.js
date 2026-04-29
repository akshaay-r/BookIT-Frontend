import API from "./axios";

// ─── PRODUCTS
export const createProduct = (data) =>
  API.post("/products/createProduct", data);
export const getMyProducts = () => API.get("/products/mine");
export const getAllProducts = () => API.get("/products/getProducts");
export const updateProduct = (id, data) =>
  API.put(`/products/updateProduct/${id}`, data);
export const deleteProduct = (id) =>
  API.delete(`/products/deleteProduct/${id}`);

// ─── USERS (Admin)
export const getAllUsers = () => API.get("/admin/users");
export const deleteUser = (id) => API.delete(`/admin/users/${id}`);
export const updateUserRole = (id, role) =>
  API.put(`/admin/users/${id}/role`, { role });

// ─── AUTH
export const loginUser = (data) => API.post("/auth/login", data);
export const registerUser = (data) => API.post("/auth/register", data);
export const getProfile = () => API.get("/auth/me");
export const updateProfile = (data) => API.put("/auth/me", data);
