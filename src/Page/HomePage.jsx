import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
        <div className="container">
          <a className="navbar-brand" href="/home">Trang chủ</a>
          <div className="d-flex">
            {auth.isLoggedIn && (
              <>
                <span className="navbar-text me-3">Xin chào, user</span>
                <button className="btn btn-outline-danger" onClick={handleLogout}>
                  Đăng xuất
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="container mt-3">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item active" aria-current="page">Trang chủ</li>
          </ol>
        </nav>

        {/* Nội dung chính */}
        <h1>Chào mừng bạn đến trang chủ!</h1>
        <p>Hiện tại bạn đang ở trang <strong>Trang chủ</strong>.</p>
      </div>
    </div>
  );
};

export default HomePage;