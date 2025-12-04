// src/API/ApiColor.js
import axios from "../config/configAxios";

export const apiGetColors = () => axios.get("/api/colors");

export const apiGetColorById = (id) => axios.get(`/api/colors/${id}`);

export const apiCreateColor = (data) => axios.post("/api/colors", data);

export const apiUpdateColor = (id, data) =>
  axios.put(`/api/colors/${id}`, data);

export const apiDeleteColor = (id) => axios.delete(`/api/colors/${id}`);

export const apiAddColorToProduct = (productId, colorId) =>
  axios.post(`/api/products/${productId}/colors/${colorId}`);
