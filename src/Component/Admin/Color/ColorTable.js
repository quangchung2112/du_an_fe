// src/Component/Admin/Color/ColorTable.js
import React from "react";
import { Button, Table } from "react-bootstrap";

const ColorTable = ({ colors, onEdit, onDelete }) => {
  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Tên màu</th>
          <th>Mã màu</th>
          <th>Preview</th>
          <th>Hành động</th>
        </tr>
      </thead>

      <tbody>
        {colors.map((item, index) => (
          <tr key={item.id}>
            <td>{index + 1}</td>
            <td>{item.name}</td>
            <td>{item.code}</td>
            <td>
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  background: item.code,
                  border: "1px solid #ccc",
                }}
              />
            </td>

            <td>
              <Button
                variant="warning"
                size="sm"
                className="me-2"
                onClick={() => onEdit(item)}
              >
                Sửa
              </Button>

              <Button
                variant="danger"
                size="sm"
                onClick={() => onDelete(item.id)}
              >
                Xoá
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default ColorTable;
