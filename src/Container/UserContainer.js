import React, { useState, useEffect } from "react";
import { Button } from "react-bootstrap";
import { toast } from "react-toastify";
import apiUser from "../API/apiUser";

import ResultFormUser from "./../Component/Admin/User/ResultFormUser";
import ModalEditUser from "./../Component/Admin/User/ModalEditUser";
import ModalCreateNewUser from "./../Component/Admin/User/ModalCreateNewUser";

const UserContainer = () => {
  const [users, setUsers] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [editingUser, setEditingUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await apiUser.getAll();

      if (res.status === 200 && res?.success === true) {
        setUsers(res?.result?.content);
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch users.");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreate = async () => {
    try {
      await apiUser.create(formData);
      setShowCreate(false);
      setFormData({ name: "", email: "", phone: "", address: "" });
      fetchUsers();
      toast.success("User created successfully.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to create user.");
    }
  };

  const handleEdit = async () => {
    try {
      console.log(editingUser.id, formData);
      let res = await apiUser.update(editingUser.id, formData);
      console.log("tr", res);
      setShowEdit(false);
      fetchUsers();
      toast.success("User updated successfully.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update user.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await apiUser.delete(id);
      fetchUsers();
      toast.success("User deleted successfully.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete user.");
    }
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setFormData(user);
    setShowEdit(true);
  };

  return (
    <div>
      <div className="d-flex justify-content-end mb-3">
        <Button onClick={() => setShowCreate(true)}>Add User</Button>
      </div>
      <ResultFormUser
        users={users}
        onEdit={openEditModal}
        onDelete={handleDelete}
      />
      <ModalCreateNewUser
        show={showCreate}
        onHide={() => setShowCreate(false)}
        formData={formData}
        setFormData={setFormData}
        handleSubmit={handleCreate}
      />
      <ModalEditUser
        show={showEdit}
        onHide={() => setShowEdit(false)}
        formData={formData}
        setFormData={setFormData}
        handleSubmit={handleEdit}
      />
    </div>
  );
};

export default UserContainer;
