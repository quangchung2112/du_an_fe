import React from "react";
import { Table } from "react-bootstrap";
import ResultFormItemUser from "./ResultFormItemUser";

const ResultFormUser = ({ users, onEdit, onDelete }) => {
  if (!users || users.length === 0) {
    return <p className="text-center mt-3">Chưa có dữ liệu User</p>;
  }

  console.log("Rendering ResultFormUser with users:", users);
  return (
    <Table
      striped
      bordered
      hover
      responsive
      className="shadow-sm bg-white rounded"
    >
      <thead className="table-dark text-center">
        <tr>
          <th>ID</th>
          <th>Tên</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Địa chỉ</th>
          <th>Role</th>
          <th>Locked</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <ResultFormItemUser
            key={user.id}
            user={user}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </tbody>
    </Table>
  );
};

export default ResultFormUser;
