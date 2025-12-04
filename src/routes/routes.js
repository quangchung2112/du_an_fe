import { Route, Routes } from "react-router-dom";
import HomePage from "../Page/HomePage";
import LayoutPage from "../Page/LayoutPage";
import ListProductByCategoryComponent from "../Component/ListProductByCategoryComponent";
import ListProductByCategoryPage from "../Page/ListProductByCategoryPage";
import ProductDetailPage from "./../Page/ProductDetailPage";
import LoginPage from "../Component/Login/Login";
import RegisterPage from "../Component/Register/Register";
import LayoutAdmin from "../Component/Admin/Layout/Layout";
import UserPage from "../Page/UserPage";
import GenderManagerPage from "../Page/GenderManagerPage";
import CategoryManagerContainer from "../Container/CategoryManagerContainer";
import ColorManagerContainer from "../Container/ColorManagerContainer";
import ColorManagerPage from "../Page/ColorManagerPage";
import ProductListPage from "./../Page/Product/ProductListPage";
export const routes = (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/" element={<LayoutPage />}>
      <Route index element={<HomePage />} />
      <Route path="/products" element={<ListProductByCategoryPage />} />
      <Route path="/products/:productId" element={<ProductDetailPage />} />
    </Route>

    <Route path="/dashboard" element={<LayoutAdmin />}>
      <Route path="users" element={<UserPage />} />
      <Route path="genders" element={<GenderManagerPage />} />
      <Route path="categories" element={<CategoryManagerContainer />} />
      <Route path="colors" element={<ColorManagerPage />} />
      <Route path="products" element={<ProductListPage />} />
    </Route>
  </Routes>
);
