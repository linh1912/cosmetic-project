import React from "react";
import { Form, Input, Button } from "antd";
import { useNavigate } from "react-router-dom";
import "../../components/auth.css";

interface SendOTPForm {
  email: string;
}

const SendOTP: React.FC = () => {
  const navigate = useNavigate();

  const handleSendOTP = (values: SendOTPForm) => {
    console.log("Gửi OTP đến:", values.email);
    navigate("/auth/verifyOTP");
  };

  return (
    <div className="auth-form">
      <h2 className="form-title">Xác minh Email</h2>

      <p className="text-center text-gray-700 mb-4">
        Nhập email của bạn để nhận mã OTP xác thực
      </p>

      <Form<SendOTPForm> layout="vertical" onFinish={handleSendOTP}>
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

        <Button type="primary" htmlType="submit" block className="form-button">
          Gửi mã OTP
        </Button>

        <p className="text-center mt-4 text-black">
          Đã có tài khoản?{" "}
          <a onClick={() => navigate("/auth/login")} className="form-link">
            Đăng nhập
          </a>
        </p>
      </Form>
    </div>
  );
};

export default SendOTP;
