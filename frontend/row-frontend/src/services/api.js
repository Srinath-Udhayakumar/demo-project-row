import axios from "axios";
import { getToken, removeToken } from "../util/auth";

const API = axios.create({
  baseURL: "http://localhost:8081",
});

API.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      removeToken();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth
export const register = (data) => API.post("/api/auth/register", data);
export const login = (data) => API.post("/api/auth/login", data);

// Products
export const getProducts = (name) =>
  API.get("/v1/products", { params: name ? { name } : {} });
export const getProductById = (id) => API.get(`/v1/products/${id}`);

// Cart
export const getCart = () => API.get("/v1/cart");
export const addCartItem = (data) => API.post("/v1/cart/items", data);
export const removeCartItem = (cartItemId) =>
  API.delete(`/v1/cart/items/${cartItemId}`);

// Orders
export const placeOrder = () => API.post("/v1/orders");
export const getOrders = () => API.get("/v1/orders");
export const getOrderById = (id) => API.get(`/v1/orders/${id}`);
export const cancelOrder = (id) => API.delete(`/v1/orders/${id}`);

export default API;