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
        label="First Name"
        name="firstName"
        value={formData.firstName}
        onChange={handleChange}
      />

      <InputFormUser
        label="Last Name"
        name="lastName"
        value={formData.lastName}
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
      <InputFormUser
        label="Role"
        name="role"
        type="select"
        //  `role` enum('GUEST','SUB_ADMIN','SUPER_ADMIN','USER') NOT NULL,
        option={[
          { label: "SUB_ADMIN", value: "SUB_ADMIN" },
          { label: "SUPER_ADMIN", value: "SUPER_ADMIN" },
          { label: "USER", value: "USER" },
        ]}
        value={formData.role}
        onChange={handleChange}
      />

      <InputFormUser
        label="Locked"
        type="select"
        name="locked"
        option={[
          { label: "Active", value: false },
          { label: "Locked", value: true },
        ]}
        value={formData.locked}
        onChange={handleChange}
      />
    </>
  );
};

export default EditFormUser;
