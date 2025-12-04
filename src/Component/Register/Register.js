import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { apiRegister, apiVerifyRegister } from "../../API/apiUser";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    password: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});
  const [otp, setOtp] = useState("");

  const validate = () => {
    let temp = {};

    if (!form.firstName) temp.firstName = "Không được để trống First Name";

    if (!form.lastName) temp.lastName = "Không được để trống Last Name";

    if (!form.email) temp.email = "Không được để trống Email";
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      temp.email = "Email không hợp lệ";

    if (!form.address) temp.address = "Không được để trống Address";

    if (!form.password) temp.password = "Không được để trống password";
    else if (form.password.length < 6 || form.password.length > 20)
      temp.password = "Password phải từ 6 đến 20 ký tự";
    else if (!/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)/.test(form.password))
      temp.password =
        "Password phải chứa ít nhất 1 chữ hoa, 1 chữ thường và 1 số";

    if (!form.phone) temp.phone = "Không được để trống phone";
    else if (!/^\d{10}$/.test(form.phone))
      temp.phone = "Số điện thoại phải có 10 chữ số";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = async (e) => {
    if (!validate()) {
      console.log("Form invalid");
      return;
    }

    const payload = { ...form };

    try {
      setLoading(true);
      let res = await apiRegister(payload);
      console.log("res", res);
      if (res && res?.status === 200 && res?.success === true) {
        setStep(2);
        toast.success(
          "Đăng ký thành công! Vui lòng kiểm tra email để xác thực OTP."
        );
      } else {
        toast.error(res?.message || "Đăng ký thất bại. Vui lòng thử lại.");
      }
    } catch (err) {
      console.log("Lỗi đăng ký:", err);
      toast.error("Đăng ký thất bại. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    try {
      let res = await apiVerifyRegister(form.email, otp);
      if (res && res?.status === 200 && res?.success === true) {
        toast.success(
          "Xác thực OTP thành công! Bạn có thể đăng nhập ngay bây giờ."
        );
        navigate("/login");
      } else {
        toast.error(res?.message || "Xác thực OTP thất bại. Vui lòng thử lại.");
      }
    } catch (err) {
      console.log("Lỗi xác thực OTP:", err);
      toast.error("Xác thực OTP thất bại. Vui lòng thử lại.");
    }
  };

  const changeValue = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      {step === 1 ? (
        <div className="min-vh-100 d-flex justify-content-center align-items-center bg-light px-3">
          <div
            className="card shadow-lg p-4"
            style={{ width: "100%", maxWidth: "450px" }}
          >
            <h3 className="text-center mb-4 fw-bold">Đăng ký</h3>

            {/* First Name */}
            <div className="mb-3">
              <label className="form-label fw-semibold">First Name</label>
              <input
                name="firstName"
                className="form-control"
                onChange={changeValue}
              />
              {errors.firstName && (
                <div className="text-danger small">{errors.firstName}</div>
              )}
            </div>

            {/* Last Name */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Last Name</label>
              <input
                name="lastName"
                className="form-control"
                onChange={changeValue}
              />
              {errors.lastName && (
                <div className="text-danger small">{errors.lastName}</div>
              )}
            </div>

            {/* Email */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                onChange={changeValue}
              />
              {errors.email && (
                <div className="text-danger small">{errors.email}</div>
              )}
            </div>

            {/* Address */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Địa chỉ</label>
              <input
                name="address"
                className="form-control"
                onChange={changeValue}
              />
              {errors.address && (
                <div className="text-danger small">{errors.address}</div>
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
                  onChange={changeValue}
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

            {/* Phone */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Số điện thoại</label>
              <input
                name="phone"
                className="form-control"
                onChange={changeValue}
              />
              {errors.phone && (
                <div className="text-danger small">{errors.phone}</div>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 fw-semibold py-2"
              onClick={handleSubmit}
              disabled={loading}
            >
              Đăng ký
            </button>

            <div className="text-center mt-3">
              Đã có tài khoản?{" "}
              <button
                type="button"
                style={{ border: 0, background: "white" }}
                onClick={() => navigate("/login")}
              >
                Đăng nhập
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div
            className="text-center p-4"
            style={{ maxWidth: "350px", margin: "0 auto" }}
          >
            <h3 className="text-center fw-bold mb-4">Xác thực OTP</h3>
            <p className="text-muted text-center">
              Mã OTP đã được gửi tới email: <b>{form.email}</b>
            </p>
            <div className="mb-3">
              <label className="fw-semibold">Nhập OTP</label>
              <input
                className="form-control"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Nhập 6 số OTP"
              />
            </div>
            <button
              type="button"
              onClick={handleVerifyOtp}
              className="btn btn-success w-100 fw-semibold py-2"
            >
              Xác nhận OTP
            </button>
          </div>
        </>
      )}
    </>
  );
};

export default RegisterPage;
