import React from "react";
import { Form } from "react-bootstrap";

const InputFormUser = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  option = [],
}) => (
  <Form.Group className="mb-3">
    <Form.Label>{label}</Form.Label>

    {type === "select" ? (
      <Form.Select name={name} value={value} onChange={onChange}>
        <option value="">-- Chọn {label.toLowerCase()} --</option>
        {option.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Form.Select>
    ) : (
      <Form.Control
        disabled={name === "email"}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
      />
    )}
  </Form.Group>
);

export default InputFormUser;
