import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

const Layout = ({ children }) => (
  <div className="d-flex">
    <Sidebar />
    <div className="flex-grow-1">
      <Header />
      <div className="p-4">{children}</div>
    </div>
  </div>
);

export default Layout;
