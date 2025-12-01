import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const resultAction = await dispatch(login({ email, password }));
    if (login.fulfilled.match(resultAction)) {
      navigate("/home");
    }
  };

  return (
    <div className="login-container d-flex justify-content-center align-items-center">
      <div className="login-box p-5 shadow-lg rounded">
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb mb-4">
            <li className="breadcrumb-item"><a href="/home">Trang chủ</a></li>
            <li className="breadcrumb-item active" aria-current="page">Đăng nhập</li>
          </ol>
        </nav>

        <h2 className="text-center mb-3 login-title">Đăng nhập</h2>
        <p className="text-center text-muted mb-4">
          Nếu bạn có một tài khoản, xin vui lòng đăng nhập.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Email*</label>
            <input
              type="email"
              className="form-control custom-input"
              placeholder="Nhập email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label>Mật khẩu*</label>
            <input
              type="password"
              className="form-control custom-input"
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {auth.error && <div className="text-danger mb-2">{auth.error}</div>}

          <button
            type="submit"
            className="btn btn-primary w-100 mb-3 btn-hover"
            disabled={auth.loading}
          >
            {auth.loading ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>
        </form>

        <div className="d-flex justify-content-between mb-3">
          <a href="/register">Đăng ký</a>
          <a href="/forgot-password">Quên mật khẩu?</a>
        </div>

        <hr />

        <div className="social-login d-flex flex-column gap-2">
          <button className="btn btn-facebook btn-hover">
            <i className="fab fa-facebook-f me-2"></i> Đăng nhập bằng Facebook
          </button>
          <button className="btn btn-google btn-hover">
            <i className="fab fa-google me-2"></i> Đăng nhập bằng Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;