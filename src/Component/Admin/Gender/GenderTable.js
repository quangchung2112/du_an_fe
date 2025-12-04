import React from "react";
import { Table, Button } from "react-bootstrap";

const GenderTable = ({ genders, onEdit, onDelete }) => {
  return (
    <Table bordered hover>
      <thead>
        <tr className="text-center">
          <th>ID</th>
          <th>Tên Gender</th>
          <th>Hành động</th>
        </tr>
      </thead>

      <tbody>
        {genders.length === 0 && (
          <tr>
            <td colSpan="3" className="text-center text-muted">
              Không có dữ liệu
            </td>
          </tr>
        )}

        {genders.map((g) => (
          <tr key={g.id} className="text-center">
            <td>{g.id}</td>
            <td>{g.name}</td>
            <td>
              <Button
                variant="warning"
                size="sm"
                className="me-2"
                onClick={() => onEdit(g)}
              >
                Sửa
              </Button>

              <Button variant="danger" size="sm" onClick={() => onDelete(g.id)}>
                Xoá
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default GenderTable;
