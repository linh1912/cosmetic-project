import React, { useState } from "react";
import { Form, Input, Button, Divider } from "antd";
import { useNavigate } from "react-router-dom";
import "../../components/auth.css";

interface RegisterFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [socialLoading, setSocialLoading] = useState<"google" | "facebook" | null>(null);
  const [submitLoading, setSubmitLoading] = useState(false);

  const handleRegister = (values: RegisterFormValues) => {
    console.log("Đăng ký:", values);
    setSubmitLoading(true);
    setTimeout(() => {
      setSubmitLoading(false);
      navigate("/auth/verifyOTP"); // UI-only
    }, 900);
  };

  // UI-only: mô phỏng đăng ký nhanh MXH
  const handleSocialClick = (provider: "google" | "facebook") => {
    setSocialLoading(provider);
    console.log(`Social signup with: ${provider} (UI only)`);
    setTimeout(() => {
      setSocialLoading(null);
      navigate("/auth/verifyOTP");
    }, 800);
  };

  return (
    <div className="auth-form">
      <h2 className="form-title">Đăng ký tài khoản</h2>

      <Form<RegisterFormValues> layout="vertical" onFinish={handleRegister}>
        <Form.Item
          label={<span className="form-label">Họ và tên</span>}
          name="fullName"
          rules={[{ required: true, message: "Vui lòng nhập họ và tên" }]}
        >
          <Input placeholder="Nhập họ và tên" className="form-input" />
        </Form.Item>

        <Form.Item
          label={<span className="form-label">Email</span>}
          name="email"
          rules={[
            { required: true, message: "Vui lòng nhập email" },
            { type: "email", message: "Email không hợp lệ" },
          ]}
        >
          <Input placeholder="Nhập email" className="form-input" />
        </Form.Item>

        <Form.Item
          label={<span className="form-label">Mật khẩu</span>}
          name="password"
          rules={[
            { required: true, message: "Vui lòng nhập mật khẩu" },
            { min: 6, message: "Mật khẩu tối thiểu 6 ký tự" },
          ]}
        >
          <Input.Password placeholder="Tạo mật khẩu" className="form-input" />
        </Form.Item>

        <Form.Item
          label={<span className="form-label">Nhập lại mật khẩu</span>}
          name="confirmPassword"
          dependencies={["password"]}
          rules={[
            { required: true, message: "Vui lòng nhập lại mật khẩu" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("password") === value) return Promise.resolve();
                return Promise.reject("Mật khẩu không khớp!");
              },
            }),
          ]}
        >
          <Input.Password placeholder="Xác nhận mật khẩu" className="form-input" />
        </Form.Item>

        <Button
          type="primary"
          htmlType="submit"
          block
          className="form-button"
          loading={submitLoading}
        >
          Đăng ký
        </Button>

        <p className="text-center mt-4 text-black">
          Đã có tài khoản?{" "}
          <a onClick={() => navigate("/auth/login")} className="form-link">
            Đăng nhập ngay
          </a>
        </p>
      </Form>

      {/* Divider + Social buttons dưới form */}
      <Divider plain className="divider-or">hoặc đăng ký nhanh bằng</Divider>

      <div className="flex flex-col gap-3">
        <Button
          block
          className="btn-social google"
          onClick={() => handleSocialClick("google")}
          loading={socialLoading === "google"}
          icon={
            <span className="icon-wrap" aria-hidden>
              {/* Google SVG */}
              <svg width="18" height="18" viewBox="0 0 48 48" fill="none">
                <path fill="#FFC107" d="M43.6 20.4H42V20H24v8h11.3C33.5 32.5 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C34.3 6.4 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c10 0 19-7.3 19-20 0-1.3-.1-2.7-.4-3.6z"/>
                <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.1 16.3 18.6 12 24 12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C34.3 6.4 29.4 4 24 4 16 4 9.2 8.6 6.3 14.7z"/>
                <path fill="#4CAF50" d="M24 44c5.1 0 9.9-1.9 13.5-5.2l-6.2-5.1C29.2 36 26.8 37 24 37c-5.2 0-9.6-3.5-11.2-8.2l-6.5 5.1C9.1 39.3 16 44 24 44z"/>
                <path fill="#1976D2" d="M43.6 20.4H42V20H24v8h11.3c-1.3 3.8-4.9 6.5-9.3 6.5-2.8 0-5.2-1-7-2.6l-6.5 5.1C15.1 39.3 19.9 42 24 42c10 0 19-7.3 19-20 0-1.3-.1-2.7-.4-3.6z"/>
              </svg>
            </span>
          }
        >
          Tiếp tục với Google
        </Button>

        <Button
          block
          className="btn-social facebook"
          onClick={() => handleSocialClick("facebook")}
          loading={socialLoading === "facebook"}
          icon={
            <span className="icon-wrap" aria-hidden>
              {/* Facebook SVG */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.675 0H1.325A1.325 1.325 0 0 0 0 1.325v21.35C0 23.403.597 24 1.325 24h11.49v-9.294H9.691V11.01h3.124V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.794.143v3.24h-1.918c-1.504 0-1.795.715-1.795 1.763v2.239h3.59l-.467 3.696h-3.123V24h6.125A1.325 1.325 0 0 0 24 22.675V1.325A1.325 1.325 0 0 0 22.675 0z"/>
              </svg>
            </span>
          }
        >
          Tiếp tục với Facebook
        </Button>
      </div>

      {/* Styles cục bộ (nếu Login.tsx đã có đoạn này thì có thể bỏ để tránh trùng) */}
      <style>{`
        .auth-form {
          width: 490px;
          background: #fff;
          padding: 50px 40px;
          border-radius: 20px;
          box-shadow: 0 8px 25px rgba(0,0,0,0.08);
          border: 1px solid rgba(235, 97, 164, 0.2);
          animation: fadeIn .4s ease;
        }
        .form-title { font-size: 26px; font-weight: 600; color: #eb61a4; text-align: center; margin-bottom: 25px; }
        .form-label { font-weight: 500; color: #000; }
        .form-input {
          border-radius: 10px !important;
          padding: 10px 14px;
          border: 1px solid rgba(0,0,0,0.15);
        }
        .form-input:hover { border-color: #eb61a4; }
        .form-button {
          background-color: #eb61a4; border: none; border-radius: 10px; height: 42px;
          font-size: 16px; font-weight: 500; transition: all .3s ease;
        }
        .form-button:hover { background-color: #d95093 !important; transform: translateY(-2px); }
        .form-link { color: #000; text-decoration: none; cursor: pointer; transition: color .3s ease; }
        .form-link:hover { color: #eb61a4; }
        .divider-or { margin: 22px 0 18px; color: rgba(0,0,0,0.45); }
        .btn-social {
          height: 42px; border-radius: 10px; font-weight: 500;
          border: 1px solid rgba(0,0,0,0.12);
          display: flex; align-items: center; justify-content: center; gap: 8px;
          transition: transform .2s ease, box-shadow .3s ease;
        }
        .btn-social.google { background: #fff; }
        .btn-social.google:hover { transform: translateY(-1px); box-shadow: 0 6px 16px rgba(0,0,0,0.08); }
        .btn-social.facebook { background: #1877F2; color: #fff; border-color: #1877F2; }
        .btn-social.facebook:hover { background: #166FE5; transform: translateY(-1px); box-shadow: 0 6px 16px rgba(24,119,242,0.25); }
        @keyframes fadeIn { from {opacity:0; transform: translateY(10px);} to {opacity:1; transform: translateY(0);} }
        @media (max-width: 768px) { .auth-form { width: 90%; padding: 35px 25px; } }
      `}</style>
    </div>
  );
};

export default Register;
