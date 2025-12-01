import React from "react";
import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
  // Lấy thông tin user đã lưu sau login
  // Ví dụ: localStorage.setItem("user", JSON.stringify({ email, role: "admin" }));
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    // Chưa login → chuyển về login
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "admin") {
    // Không phải admin → chuyển về trang khác (ví dụ trang chủ)
    return <Navigate to="/" replace />;
  }

  // Là admin → cho phép truy cập
  return children;
};

export default AdminRoute;