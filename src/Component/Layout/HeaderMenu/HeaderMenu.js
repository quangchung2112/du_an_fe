import React from "react";
import "./HeaderMenu.css"; // import CSS tùy chỉnh
import { Link } from "react-router-dom";

const HeaderMenu = ({ listCategory, listCategoriesNu, listCategoriesNam }) => {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark"
      style={{ backgroundColor: "#7b4c5a" }}
    >
      <div className="container">
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="#">
                Trang Chủ
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="#">
                Giới Thiệu
              </Link>
            </li>

            <li className="nav-item dropdown hover-dropdown">
              <span className="nav-link dropdown-toggle">Danh mục</span>

              <div className="dropdown-menu mega-menu">
                <ul>
                  <li className="dropdown-header">
                    {listCategoriesNam && listCategoriesNam?.name}
                  </li>
                  {listCategoriesNam &&
                    listCategoriesNam?.data &&
                    listCategoriesNam?.data.length > 0 &&
                    listCategoriesNam?.data.map((item, index) => (
                      <li key={index}>
                        <Link
                          className="dropdown-item"
                          to={`/products?categoryId=${item.id}`}
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                </ul>
                <ul>
                  <li className="dropdown-header">
                    {listCategoriesNu && listCategoriesNu?.name}
                  </li>
                  {listCategoriesNu &&
                    listCategoriesNu?.data &&
                    listCategoriesNu?.data.length > 0 &&
                    listCategoriesNu?.data.map((item, index) => (
                      <li key={index}>
                        <Link
                          className="dropdown-item"
                          to={`/products?categoryId=${item.id}`}
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </li>

            <li className="nav-item dropdown hover-dropdown">
              <a className="nav-link dropdown-toggle" href="#" role="button">
                Hướng Dẫn
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a className="dropdown-item" href="#">
                    Hướng dẫn 1
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Hướng dẫn 2
                  </a>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">
                Blog
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Liên Hệ
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default HeaderMenu;
