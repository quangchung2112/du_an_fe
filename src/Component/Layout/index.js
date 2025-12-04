import React from "react";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import Footer from "../Home/Footer/Footer";

const Layout = ({ listCategory, listCategoriesNam, listCategoriesNu }) => {
  return (
    <>
      <div style={{ height: "166px" }}>
        <Header
          listCategory={listCategory}
          listCategoriesNam={listCategoriesNam}
          listCategoriesNu={listCategoriesNu}
        />
      </div>

      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;
