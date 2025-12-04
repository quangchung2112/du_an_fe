import React from "react";
import { Link } from "react-router-dom";
import SiteHeader from "./SiteHeader";
import { FaPhone } from "react-icons/fa6";
import { FaShippingFast } from "react-icons/fa";
import { IoWalletSharp } from "react-icons/io5";
import { FaCartShopping } from "react-icons/fa6";

import HeaderMenu from "./HeaderMenu/HeaderMenu";
const Header = ({ listCategory, listCategoriesNu, listCategoriesNam }) => {
  return (
    <div className=" position-fixed top-0 start-0 end-0 z-3 header-shadow bg-white layout-header">
      <SiteHeader />

      <div className="bg-white">
        <div className="container">
          <nav className="navbar navbar-expand-lg navbar-light bg-light sticky-top shadow-sm">
            <div className="container">
              <div>
                <Link className="navbar-brand fs-3" to="/">
                  <img
                    src="https://bizweb.dktcdn.net/100/113/556/themes/161811/assets/logo.png?1676963410531"
                    alt="anh logo"
                  />
                </Link>
              </div>

              <div className="d-flex gap-4 my-2">
                {/* Khối 1 */}
                <div className="d-flex">
                  <span className="m-0 d-flex justify-content-center align-items-center p-2 ">
                    <FaPhone style={{ fontSize: "25px" }} />
                  </span>
                  <span className="d-flex flex-column">
                    <span className="fw-bold">HOTLINE</span>
                    <span style={{ fontSize: "13px", color: "#66645c" }}>
                      19006750
                    </span>
                  </span>
                </div>
                {/* Khối 1 */}

                {/* Khối 2 */}
                <div className="d-flex">
                  <span className="m-0 d-flex justify-content-center align-items-center p-2 ">
                    <FaShippingFast style={{ fontSize: "25px" }} />
                  </span>
                  <span className="d-flex flex-column">
                    <span className="fw-bold">MIỄN PHÍ GIAO HÀNG</span>
                    <span style={{ fontSize: "13px", color: "#66645c" }}>
                      Tận nơi - Toàn quốc
                    </span>
                  </span>
                </div>
                {/* Khối 2 */}

                {/* Khối 3 */}
                <div className="d-flex">
                  <span className="m-0 d-flex justify-content-center align-items-center p-2 ">
                    <IoWalletSharp style={{ fontSize: "25px" }} />
                  </span>
                  <span className="d-flex flex-column">
                    <span className="fw-bold">HÌNH THỨC THANH TOÁN</span>
                    <span style={{ fontSize: "13px", color: "#66645c" }}>
                      Thanh toán linh động
                    </span>
                  </span>
                </div>
                {/* Khối 3 */}
              </div>

              <div className="d-flex align-items-center ">
                <span style={{ fontSize: "25px" }}>
                  <FaCartShopping />
                </span>
                <p className="m-0 ms-2">
                  <span>0</span> sản phẩm
                </p>
              </div>
            </div>
          </nav>
        </div>
      </div>

      <HeaderMenu
        listCategory={listCategory}
        listCategoriesNam={listCategoriesNam}
        listCategoriesNu={listCategoriesNu}
      />
    </div>
  );
};

export default Header;
