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
        <Link to="/dashboard/users" className="nav-link text-white">
          Users
        </Link>
      </Nav.Item>
      <Nav.Item>
        <Link to="/dashboard/genders" className="nav-link text-white">
          Gender
        </Link>
      </Nav.Item>
      <Nav.Item>
        <Link to="/dashboard/categories" className="nav-link text-white">
          Categoriy
        </Link>
      </Nav.Item>
      <Nav.Item>
        <Link to="/dashboard/colors" className="nav-link text-white">
          Color
        </Link>
      </Nav.Item>
      <Nav.Item>
        <Link to="/dashboard/products" className="nav-link text-white">
          Product
        </Link>
      </Nav.Item>
    </Nav>
  </div>
);

export default Sidebar;
