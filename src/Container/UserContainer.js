import React, { useState, useEffect } from "react";
import { Button } from "react-bootstrap";
import ResultFormUser from "../Components/User/ResultFormUser";
// import {
//   ModalCreateNewUser,
//   ModalEditUser,
// } from "../Components/User/ModalCreateNewUser";
import ModalCreateNewUser from "../Components/User/ModalCreateNewUser";
import ModalEditUser from "../Components/User/ModalEditUser";
import UserApi from "../API/UserApi";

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
      const res = await UserApi.getAll();
      setUsers(res.data.result || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreate = async () => {
    await UserApi.create(formData);
    setShowCreate(false);
    setFormData({ name: "", email: "", phone: "", address: "" });
    fetchUsers();
  };

  const handleEdit = async () => {
    await UserApi.update(editingUser.id, formData);
    setShowEdit(false);
    fetchUsers();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    await UserApi.delete(id);
    fetchUsers();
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
