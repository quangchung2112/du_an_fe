import React from "react";
import InputFormUser from "./InputFormUser";

const EditFormUser = ({ formData, setFormData }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <>
      <InputFormUser
        label="Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
      />
      <InputFormUser
        label="Email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        type="email"
      />
      <InputFormUser
        label="Phone"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
      />
      <InputFormUser
        label="Address"
        name="address"
        value={formData.address}
        onChange={handleChange}
      />
    </>
  );
};

export default EditFormUser;
