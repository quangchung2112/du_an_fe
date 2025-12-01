// import axiosClient from "./axiosClient";
import axios from "../config/configAxios.js";

const UserApi = {
  getAll: () => axios.get("v1/users"),
  create: (data) => axios.post("v1/users", data),
  update: (id, data) => axios.put(`v1/users/${id}`, data),
  delete: (id) => axios.delete(`v1/users/${id}`),
};

export default UserApi;
