// import { Route, Routes, Navigate } from "react-router-dom";
// import LoginPage from "../Page/LoginPage";
// import ProductManagement from "../Page/ProductManagement";
// import AdminRoute from "../utils/AdminRoute";

// export const routes = (
//   <Routes>
//     <Route path="/" element={<Navigate to="/login" />} />
//     <Route path="/login" element={<LoginPage />} />

//     {/* Route quản lý sản phẩm chỉ dành cho admin */}
//     <Route
//       path="/products"
//       element={
//         <AdminRoute>
//           <ProductManagement />
//         </AdminRoute>
//       }
//     />
    
//     {/* Các route admin khác cũng có thể bọc bằng AdminRoute */}
//   </Routes>
// );
import { Route, Routes } from "react-router-dom";
import ProductManagement from "../Page/ProductManagement";
import LoginPage from "../Page/LoginPage";

export const routes = (
  <Routes>
    {/* Khi chạy React, trực tiếp vào ProductManagement */}
    {/* <Route path="*" element={<ProductManagement />} /> */}


    <Route path="*" element={<ProductManagement/>} />
  </Routes>
);