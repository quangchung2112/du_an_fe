import React from "react";
import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";

const Sidebar = () => (
  <div
    className="sidebar bg-dark text-white p-3"
    style={{ minHeight: "100vh" }}
  >
    <h3>Admin</h3>
    <Nav className="flex-column mt-3">
      <Nav.Item>
        <Link to="/users" className="nav-link text-white">
          Users
        </Link>
      </Nav.Item>
      <Nav.Item>
        <Link to="/accounts" className="nav-link text-white">
          Accounts
        </Link>
      </Nav.Item>
    </Nav>
  </div>
);

export default Sidebar;
