// src/Container/ColorManagerContainer.js
import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { toast } from "react-toastify";

import {
  apiGetColors,
  apiCreateColor,
  apiUpdateColor,
  apiDeleteColor,
} from "../API/ApiColor";

import ColorTable from "../Component/Admin/Color/ColorTable";
import ColorModal from "../Component/Admin/Color/ColorModal";

const ColorManagerContainer = () => {
  const [colors, setColors] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({ name: "", code: "" });

  // Load list
  const loadColors = async () => {
    try {
      const res = await apiGetColors();
      setColors(res?.result);
    } catch (err) {
      toast.error("Lỗi khi tải danh sách màu");
    }
  };

  useEffect(() => {
    loadColors();
  }, []);

  // Open create modal
  const openCreate = () => {
    setIsEdit(false);
    setForm({ name: "", code: "" });
    setShowModal(true);
  };

  // Open edit modal
  const openEdit = (item) => {
    setIsEdit(true);
    setEditId(item.id);
    setForm({ name: item.name, code: item.code });
    setShowModal(true);
  };

  // Submit (Create + Update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEdit) {
        await apiUpdateColor(editId, form);
        toast.success("Cập nhật thành công!");
      } else {
        await apiCreateColor(form);
        toast.success("Tạo mới thành công!");
      }

      setShowModal(false);
      loadColors();
    } catch (err) {
      const msg = err?.response?.data?.message || "Có lỗi xảy ra!";
      toast.error(msg);
    }
  };

  // Delete color
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn chắc chắn muốn xoá Color này?")) return;

    try {
      await apiDeleteColor(id);
      toast.success("Xoá thành công!");
      loadColors();
    } catch (err) {
      toast.error("Không thể xoá!");
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between mb-3">
        <h3>Quản lý Color</h3>
        <Button onClick={openCreate}>+ Thêm Color</Button>
      </div>

      <ColorTable colors={colors} onEdit={openEdit} onDelete={handleDelete} />

      {showModal && (
        <ColorModal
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

export default ColorManagerContainer;
