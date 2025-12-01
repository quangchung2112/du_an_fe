import React from "react";
import { Form } from "react-bootstrap";

const InputFormUser = ({ label, name, value, onChange, type = "text" }) => (
  <Form.Group className="mb-3">
    <Form.Label>{label}</Form.Label>
    <Form.Control type={type} name={name} value={value} onChange={onChange} />
  </Form.Group>
);

export default InputFormUser;
