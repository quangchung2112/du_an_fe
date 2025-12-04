import React, { useState, useEffect } from "react";
import { Button, Spinner, Alert } from "react-bootstrap";

import CategoryTable from "../Component/Admin/Category/CategoryTable";
import CategoryModal from "../Component/Admin/Category/CategoryModal";

import {
  apiGetCategories,
  apiCreateCategory,
  apiUpdateCategory,
  apiDeleteCategory,
} from "../API/ApiCategory";

import { apiGetGenders } from "../API/ApiGender";

const CategoryManagerContainer = () => {
  const [categories, setCategories] = useState([]);
  const [genders, setGenders] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    genderId: "",
    file: null,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load Gender
  const loadGenders = async () => {
    try {
      const res = await apiGetGenders();
      setGenders(res?.result || []);
    } catch (err) {
      console.error("LOAD GENDER ERROR:", err);
    }
  };

  // Load Category
  const loadCategories = async () => {
    setLoading(true);
    try {
      const res = await apiGetCategories();
      console.log("res", res);
      setCategories(res?.result.content || []);
    } catch (err) {
      setError("Không thể load Category");
      console.error("LOAD CATEGORY ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
    loadGenders();
  }, []);

  // OPEN CREATE
  const openCreate = () => {
    setIsEdit(false);
    setForm({ name: "", genderId: "", file: null });
    setShowModal(true);
  };

  // OPEN EDIT
  const openEdit = (item) => {
    console.log("edit", item);
    setIsEdit(true);
    setEditId(item.id);
    setForm({
      name: item.name,
      genderId: item.gender.id,
      file: null,
      imageUrl: item.image,
    });
    setShowModal(true);
  };

  // SUBMIT CREATE/UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("genderId", form.genderId);

      if (form.file) formData.append("file", form.file);

      if (!isEdit) {
        await apiCreateCategory(formData);
        setSuccess("Thêm Category thành công!");
      } else {
        await apiUpdateCategory(editId, formData);
        setSuccess("Cập nhật Category thành công!");
      }

      setShowModal(false);
      loadCategories();
    } catch (err) {
      setError("Lỗi xử lý dữ liệu");
      console.error("SUBMIT CATEGORY ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa category?")) return;
    setLoading(true);
    try {
      await apiDeleteCategory(id);
      setSuccess("Xóa thành công!");
      loadCategories();
    } catch (err) {
      setError("Không thể xóa Category");
      console.error("DELETE ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between mb-3">
        <h3>Quản lý Category</h3>
        <Button onClick={openCreate}>+ Thêm Category</Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      {loading && (
        <div className="text-center my-3">
          <Spinner animation="border" />
        </div>
      )}

      {!loading && (
        <CategoryTable
          categories={categories}
          onEdit={openEdit}
          onDelete={handleDelete}
        />
      )}

      {showModal && (
        <CategoryModal
          show={showModal}
          onHide={() => setShowModal(false)}
          isEdit={isEdit}
          genders={genders}
          form={form}
          setForm={setForm}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
};

export default CategoryManagerContainer;
