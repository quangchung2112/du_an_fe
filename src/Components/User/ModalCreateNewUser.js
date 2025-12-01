import React from "react";
import { Modal, Button } from "react-bootstrap";
import EditFormUser from "./EditFormUser";

const ModalCreateNewUser = ({
  show,
  onHide,
  formData,
  setFormData,
  handleSubmit,
}) => (
  <Modal show={show} onHide={onHide} centered>
    <Modal.Header closeButton>
      <Modal.Title>Create User</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      <EditFormUser formData={formData} setFormData={setFormData} />
    </Modal.Body>
    <Modal.Footer>
      <Button variant="secondary" onClick={onHide}>
        Cancel
      </Button>
      <Button variant="primary" onClick={handleSubmit}>
        Create
      </Button>
    </Modal.Footer>
  </Modal>
);

export default ModalCreateNewUser;
