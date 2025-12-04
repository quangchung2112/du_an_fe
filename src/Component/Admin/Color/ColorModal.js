// src/Component/Admin/Color/ColorModal.js
import React from "react";
import { Modal, Button, Form } from "react-bootstrap";

const ColorModal = ({ show, onHide, isEdit, form, setForm, onSubmit }) => {
  return (
    <Modal show={show} onHide={onHide} centered>
      <Form onSubmit={onSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>{isEdit ? "Sửa Color" : "Thêm Color"}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Tên màu</Form.Label>
            <Form.Control
              type="text"
              placeholder="VD: Đỏ, Xanh biển..."
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>Mã màu (HEX)</Form.Label>
            <Form.Control
              type="text"
              placeholder="#FFFFFF"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
            />
          </Form.Group>

          {/* Preview color */}
          {form.code && (
            <div
              className="mt-3"
              style={{
                width: "80px",
                height: "80px",
                background: form.code,
                border: "1px solid #ccc",
              }}
            ></div>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>
            Đóng
          </Button>
          <Button variant="primary" type="submit">
            {isEdit ? "Cập nhật" : "Thêm mới"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default ColorModal;
