import axios from "../config/configAxios";

const getListCategory = async () => {
  return await axios.get(`/api/v1/categories`);
};

const getProductsByCategory = async (categoryId, page) => {
  return await axios.get(`/api/products/categories/${categoryId}?page=${page}`);
};

// Lấy danh sách category (có phân trang)
export const apiGetCategories = (page = 0, size = 10) => {
  return axios.get(`/api/v1/categories?page=${page}&size=${size}`);
};

// Lấy category theo ID
export const apiGetCategoryById = (id) => {
  return axios.get(`/api/v1/categories/${id}`);
};

// Lấy category theo gender
export const apiGetCategoryByGender = (genderName) => {
  return axios.get(`/api/v1/categories/gender?genderName=${genderName}`);
};

// Tạo category
export const apiCreateCategory = (formData) => {
  return axios.post(`/api/v1/categories`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

// Cập nhật category
export const apiUpdateCategory = (id, formData) => {
  return axios.put(`/api/v1/categories/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

// Xóa category
export const apiDeleteCategory = (id) => {
  return axios.delete(`/api/v1/categories/${id}`);
};

export { getListCategory, getProductsByCategory };
