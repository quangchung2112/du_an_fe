import React from "react";
import { Modal, Button, Form } from "react-bootstrap";

const CategoryModal = ({
  show,
  onHide,
  isEdit,
  genders,
  form,
  setForm,
  onSubmit,
}) => {
  console.log("sang model sửa", form);
  console.log("gender", genders);
  return (
    <Modal show={show} onHide={onHide} centered>
      <Form onSubmit={onSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>{isEdit ? "Sửa Category" : "Thêm Category"}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Tên Category</Form.Label>
            <Form.Control
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Gender</Form.Label>
            <Form.Select
              value={form?.genderId}
              onChange={(e) => setForm({ ...form, genderId: e.target.value })}
            >
              <option value="">-- Chọn gender --</option>
              {genders.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Ảnh Category</Form.Label>

            {/* ẢNH CŨ */}
            {isEdit && form.imageUrl && (
              <div className="mb-2">
                <img
                  src={
                    form.file ? URL.createObjectURL(form.file) : form.imageUrl
                  }
                  alt="old"
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "6px",
                    border: "1px solid #ddd",
                  }}
                />
              </div>
            )}

            {/* CHỌN ẢNH MỚI */}
            <Form.Control
              type="file"
              accept="image/*"
              onChange={(e) => setForm({ ...form, file: e.target.files[0] })}
            />
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>
            Đóng
          </Button>
          <Button type="submit" variant="primary">
            {isEdit ? "Cập nhật" : "Thêm mới"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default CategoryModal;
