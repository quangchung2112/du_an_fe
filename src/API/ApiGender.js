import axios from "../config/configAxios";

// GET all
export const apiGetGenders = () => axios.get("/api/genders");

// GET by id
export const apiGetGenderById = (id) => axios.get(`/api/genders/${id}`);

// CREATE
export const apiCreateGender = (data) => axios.post("/api/genders", data);

// UPDATE
export const apiUpdateGender = (id, data) =>
  axios.put(`/api/genders/${id}`, data);

// DELETE
export const apiDeleteGender = (id) => axios.delete(`/api/genders/${id}`);
