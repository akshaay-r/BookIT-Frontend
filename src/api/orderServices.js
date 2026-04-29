import API from "./axios";

export const getSellerOrders = () => API.get("/orders/seller");
export const updateOrderStatus = (id, status) =>
  API.put(`/orders/${id}/status`, { status });
export const createOrder = (data) => API.post("/orders", data);
