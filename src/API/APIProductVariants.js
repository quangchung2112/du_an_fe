import axios from "../config/configAxios";

const getAllVariantsOfProduct = async (productId) => {
  return axios.get(`/api/v1/products/${productId}/variants`);
};

export const apiCreateVariant = (payload) =>
  axios.post(`/api/variants`, payload);

export const apiDeleteVariant = (variantId) =>
  axios.delete(`/api/variants/${variantId}`);

export { getAllVariantsOfProduct };
