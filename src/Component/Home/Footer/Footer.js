import React from "react";
import "./Footer.css"; // CSS riêng cho footer
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer
      className="footer bg-dark text-white py-5 "
      style={{ margin: "40px 0px" }}
    >
      <div className="container">
        <div className="row">
          {/* Chính sách */}
          <div className="col-md-3 mb-4">
            <h5>CHÍNH SÁCH</h5>
            <ul className="list-unstyled">
              <li>
                <a href="#">TRANG CHỦ</a>
              </li>
              <li>
                <a href="#">GIỚI THIỆU</a>
              </li>
              <li>
                <a href="#">SẢN PHẨM</a>
              </li>
              <li>
                <a href="#">HƯỚNG DẪN</a>
              </li>
              <li>
                <a href="#">BLOG</a>
              </li>
              <li>
                <a href="#">LIÊN HỆ</a>
              </li>
            </ul>
          </div>

          {/* Hướng dẫn */}
          <div className="col-md-3 mb-4">
            <h5>HƯỚNG DẪN</h5>
            <ul className="list-unstyled">
              <li>
                <a href="#">TRANG CHỦ</a>
              </li>
              <li>
                <a href="#">GIỚI THIỆU</a>
              </li>
              <li>
                <a href="#">SẢN PHẨM</a>
              </li>
              <li>
                <a href="#">HƯỚNG DẪN</a>
              </li>
              <li>
                <a href="#">BLOG</a>
              </li>
              <li>
                <a href="#">LIÊN HỆ</a>
              </li>
            </ul>
          </div>

          {/* Liên hệ */}
          <div className="col-md-3 mb-4">
            <h5>LIÊN HỆ</h5>
            <p style={{ fontSize: "14px" }}>
              Ladeco Building - 266 Đội Cấn, Ba Đình, Hà Nội
            </p>
            <p>1900637157</p>
            <p>support@sapo.vn</p>
          </div>

          {/* Bản tin */}
          <div className="col-md-3 mb-4">
            <h5>TRỞ ĐẦU BẢN TIN</h5>
            <p>Nhận được thông tin mới nhất từ website</p>
            <input
              type="email"
              className="form-control mb-2"
              placeholder="Email nhận tin"
            />
            <button className="btn btn-primary w-100">Đăng ký</button>
            <div className="mt-3">
              <span>KẾT NỐI:</span>
              <div className="social-icons mt-2">
                <a href="#">
                  <FaFacebookF />
                </a>
                <a href="#">
                  <FaTwitter />
                </a>
                <a href="#">
                  <FaYoutube />
                </a>
                <a href="#">
                  <FaInstagram />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
