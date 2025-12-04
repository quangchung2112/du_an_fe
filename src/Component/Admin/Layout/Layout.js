import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";

const LayoutAdmin = ({ children }) => (
  <div className="d-flex">
    <Sidebar />
    <div className="flex-grow-1">
      <Header />
      {/* <div className="p-4">{children}</div> */}
      <div className="p-4">
        <Outlet />
      </div>
    </div>
  </div>
);

export default LayoutAdmin;
