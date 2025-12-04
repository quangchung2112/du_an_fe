import React from "react";
import { Button } from "react-bootstrap";

const ResultFormItemUser = ({ user, onEdit, onDelete }) => {
  return (
    <tr className="align-middle">
      <td>{user.id}</td>
      <td>{user.firstName}</td>
      <td>{user.email}</td>
      <td>{user.phone}</td>
      <td>{user.address}</td>
      <td>{user.role}</td>
      <td>{user.locked ? "Locked" : "Active"}</td>
      <td>
        <Button
          variant="warning"
          size="sm"
          className="me-2"
          onClick={() => onEdit(user)}
        >
          Edit
        </Button>
        <Button variant="danger" size="sm" onClick={() => onDelete(user.id)}>
          Delete
        </Button>
      </td>
    </tr>
  );
};

export default ResultFormItemUser;
