import axios from "../config/configAxios";

const getDetailProductById = async (productId) => {
  return axios.get(`/api/products/${productId}`);
};

export const apiGetAllProducts = (page, size) =>
  axios.get(`/api/products?page=${page}&size=${size}`);

export const apiGetProducts = () => axios.get("/api/products");

export const apiGetProductById = (id) => axios.get(`/api/products/${id}`);

export const apiCreateProduct = (formData) =>
  axios.post("/api/products", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const apiUpdateProduct = (id, formData) =>
  axios.put(`/api/products/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const apiDeleteProduct = (id) => axios.delete(`/api/products/${id}`);

export { getDetailProductById };
