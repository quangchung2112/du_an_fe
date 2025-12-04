import React from "react";
import { Button, Table } from "react-bootstrap";

const CategoryTable = ({ categories, onEdit, onDelete }) => {
  return (
    <Table bordered hover>
      <thead>
        <tr>
          <th>ID</th>
          <th>Tên</th>
          <th>Gender</th>
          <th>Ảnh</th>
          <th>Hành động</th>
        </tr>
      </thead>

      <tbody>
        {categories.map((c) => (
          <tr key={c.id}>
            <td>{c.id}</td>
            <td>{c.name}</td>
            <td>{c.gender?.name}</td>
            <td>
              <img src={c.image} alt="" width="60" height="60" />
            </td>
            <td>
              <Button size="sm" onClick={() => onEdit(c)} className="me-2">
                Sửa
              </Button>
              <Button size="sm" variant="danger" onClick={() => onDelete(c.id)}>
                Xóa
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default CategoryTable;
