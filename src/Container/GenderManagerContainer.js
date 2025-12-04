import React, { useEffect, useState } from "react";
import { Button, Spinner, Alert } from "react-bootstrap";

import GenderTable from "./../Component/Admin/Gender/GenderTable";
import GenderModal from "./../Component/Admin/Gender/GenderModal";

import {
  apiGetGenders,
  apiCreateGender,
  apiUpdateGender,
  apiDeleteGender,
} from "./../API/ApiGender";

const GenderManagerContainer = () => {
  const [genders, setGenders] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: "" });

  const [loading, setLoading] = useState(false); // loading khi gọi API
  const [error, setError] = useState(""); // lỗi API hoặc hệ thống
  const [success, setSuccess] = useState(""); // message success

  const loadGenders = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await apiGetGenders();
      setGenders(res?.result || []);
    } catch (err) {
      setError("Không tải được danh sách gender. Vui lòng thử lại.");
      console.error("GET GENDER ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGenders();
  }, []);

  const openCreate = () => {
    setIsEdit(false);
    setForm({ name: "" });
    setShowModal(true);
    setError("");
  };

  const openEdit = (gender) => {
    setIsEdit(true);
    setEditId(gender.id);
    setForm({ name: gender.name });
    setShowModal(true);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      if (!isEdit) {
        await apiCreateGender(form);
        setSuccess("Thêm gender thành công!");
      } else {
        await apiUpdateGender(editId, form);
        setSuccess("Cập nhật gender thành công!");
      }

      setShowModal(false);
      await loadGenders();
    } catch (err) {
      setError("Lỗi xử lý dữ liệu. Vui lòng kiểm tra lại!");
      console.error("SUBMIT ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm("Bạn chắc chắn muốn xoá gender này?");
    if (!confirm) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await apiDeleteGender(id);
      setSuccess("Đã xoá gender!");
      await loadGenders();
    } catch (err) {
      setError("Không thể xoá gender. Vui lòng thử lại!");
      console.error("DELETE ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      {/* ========== Title + Button ========= */}
      <div className="d-flex justify-content-between mb-3">
        <h3>Quản lý Gender</h3>
        <Button onClick={openCreate}>+ Thêm Gender</Button>
      </div>

      {/* ========== Notification ========= */}
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      {/* ========== Loading Indicator ========= */}
      {loading && (
        <div className="text-center my-3">
          <Spinner animation="border" />
        </div>
      )}

      {/* ========== TABLE ========= */}
      {!loading && (
        <GenderTable
          genders={genders}
          onEdit={openEdit}
          onDelete={handleDelete}
        />
      )}

      {/* ========== MODAL CREATE/EDIT ========= */}
      {showModal && (
        <GenderModal
          show={showModal}
          onHide={() => setShowModal(false)}
          isEdit={isEdit}
          form={form}
          setForm={setForm}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
};

export default GenderManagerContainer;
