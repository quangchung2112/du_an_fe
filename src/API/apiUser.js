import axios from "../config/configAxios";

const apiRegister = async (payload) => {
  return await axios.post(`/api/v1/users`, payload);
};

const apiVerifyRegister = async (email, otp) => {
  return await axios.get(`/api/v1/users/verify-otp?email=${email}&otp=${otp}`);
};

const apiLogin = (payload) => {
  return axios.post("/api/v1/users/login", payload);
};

const apiMyInfo = () => {
  return axios.get("/api/v1/users/my-info", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};

const apiLogout = (data) => {
  return axios.post("/api/v1/users/logout", data);
};

const apiUser = {
  getAll: async () => await axios.get("/api/v1/users"),
  create: async (data) => await axios.post("v1/users", data),
  update: async (id, data) => {
    return await axios.put(`/api/v1/users/${id}/admin`, data, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  },

  delete: async (id) => await axios.delete(`v1/users/${id}`),
};

export { apiRegister, apiVerifyRegister, apiLogin, apiMyInfo, apiLogout };

export default apiUser;
