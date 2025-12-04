import React, { use, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { apiLogin } from "../../API/apiUser";

const LoginPage = () => {
  const token = localStorage.getItem("token");
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let temp = {};

    if (!form.email) temp.email = "Không được để trống Email";
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      temp.email = "Email không hợp lệ";

    if (!form.password) temp.password = "Không được để trống password";
    else if (form.password.length < 6 || form.password.length > 20)
      temp.password = "Password phải từ 6 đến 20 ký tự";
    // else if (!/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)/.test(form.password))
    //   temp.password =
    //     "Password phải chứa ít nhất 1 chữ hoa, 1 chữ thường và 1 số";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token, navigate]);

  const handleSubmit = async () => {
    if (!validate()) {
      return;
    }

    try {
      let res = await apiLogin(form);

      if (res && res?.status === 200 && res?.success === true) {
        toast.success("Đăng nhập thành công!");
        localStorage.setItem("token", res?.result);
        navigate("/");
      } else {
        console.log("vào đây", res?.message);
        toast.error(res?.message || "Đăng nhập thất bại. Vui lòng thử lại.");
      }
    } catch (err) {
      console.log("Lỗi đăng nhập:", err);
      toast.error("Đăng nhập thất bại. Vui lòng thử lại.");
    }
    console.log("Đăng nhập với:", form);
  };

  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-center bg-light px-3">
      <div
        className="card shadow-lg p-4"
        style={{ width: "100%", maxWidth: "420px" }}
      >
        {/* Title */}
        <h3 className="text-center mb-4 fw-bold">Đăng nhập</h3>

        <form>
          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Nhập email..."
              onChange={(e) => {
                setForm({ ...form, email: e.target.value });
              }}
            />

            {errors.email && (
              <div className="text-danger small">{errors.email}</div>
            )}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Mật khẩu</label>
            <div className="input-group">
              <input
                type={showPass ? "text" : "password"}
                name="password"
                className="form-control"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? "Ẩn" : "Hiện"}
              </button>
            </div>

            {errors.password && (
              <div className="text-danger small">{errors.password}</div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="button"
            onClick={handleSubmit}
            className="btn btn-primary w-100 fw-semibold py-2 mt-2"
          >
            Đăng nhập
          </button>

          {/* Forgot Password */}
          <div className="text-center mt-3">
            <span>Quên mật khẩu?</span>
          </div>

          {/* Register */}
          <div className="text-center mt-2 text-muted">
            Chưa có tài khoản?{" "}
            <button
              type="button"
              style={{ border: "0", backgroundColor: "White" }}
              onClick={() => {
                navigate("/register");
              }}
            >
              Đăng ký ngay
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
