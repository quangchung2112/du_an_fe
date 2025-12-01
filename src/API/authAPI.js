import axiosInstance from "../config/configAxios";

export const loginAPI = async (email, password) => {
  try {
    const response = await axiosInstance.post("/v1/users/login", { email, password });
    return response.data;
  } catch (err) {
    if (err.response) {
      return err.response.data;
    }
    return { success: false, message: "Không thể kết nối server", status: 500 };
  }
};