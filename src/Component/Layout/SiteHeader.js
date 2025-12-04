import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MdPeople } from "react-icons/md";
import { FaCaretDown } from "react-icons/fa";
import { toast } from "react-toastify";
import { apiMyInfo } from "../../API/apiUser";

const SiteHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null); // lưu thông tin user
  const token = localStorage.getItem("token");

  const fetchUserInfo = async () => {
    if (!token) return;

    try {
      const res = await apiMyInfo(); // apiMyInfo đã gửi kèm token

      setUser(res?.result); // lưu thông tin user vào state
    } catch (error) {
      toast.error("Phiên đăng nhập hết hạn");
      localStorage.removeItem("token"); // xóa token nếu hết hạn
      setUser(null);
    }
  };

  useEffect(() => {
    fetchUserInfo();
  }, [token]);

  return (
    <div className="bg-light shadow-sm">
      <div className="container">
        <div
          className="row p-0 m-0 d-flex align-items-center"
          style={{ height: "35px" }}
        >
          <div className="col-md-6 p-0 h-100">
            <p className="d-flex align-items-center h-100">
              {user ? (
                <>Xin chào, {user.firstName}</>
              ) : (
                <>
                  Xin chào, bạn có thể{" "}
                  <Link
                    to="/login"
                    className="text-decoration-none text-black px-1"
                  >
                    Đăng nhập
                  </Link>{" "}
                  hoặc{" "}
                  <Link
                    to="/register"
                    className="text-decoration-none text-black px-1"
                  >
                    Tạo tài khoản
                  </Link>
                </>
              )}
            </p>
          </div>
          <div
            className="col-md-6 p-0 h-100 d-flex justify-content-end position-relative"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
          >
            <p className="d-flex align-items-center h-100 m-0 ">
              <span className="pe-2">
                <MdPeople />
              </span>

              <span className="pe-2">
                {user ? user.firstName : "Tài khoản"}
              </span>
              <span>
                <FaCaretDown />
              </span>
            </p>

            <ul
              className={`dropdown-menu ${
                isOpen ? "show" : ""
              } position-absolute top-100 bg-white shadow-sm list-unstyled`}
              style={{ zIndex: "9999", width: "150px" }}
            >
              {!user && (
                <>
                  <li className="dropdown-item py-2 px-2 ">
                    <Link
                      className="text-decoration-none text-black"
                      to="/login"
                    >
                      Đăng nhập
                    </Link>
                  </li>
                  <li className="dropdown-item py-2 px-2  ">
                    <Link
                      className="text-decoration-none text-black"
                      to="/register"
                    >
                      Tạo tài khoản
                    </Link>
                  </li>
                </>
              )}
              {user && (
                <li className="dropdown-item py-2 px-2 ">
                  <span> Log Out</span>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SiteHeader;
