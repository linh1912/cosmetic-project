import React from "react";
import { Form, Input, Button } from "antd";
import { useNavigate } from "react-router-dom";
import "../../components/auth.css";


interface VerifyOTPForm {
  otp: string;
}

const VerifyOTP: React.FC = () => {
  const navigate = useNavigate();

  const handleVerify = (values: VerifyOTPForm) => {
    console.log("OTP:", values.otp);
    navigate("/auth/reset-password");
  };

  return (
    <div className="auth-form">
      <h2 className="form-title">Xác nhận mã OTP</h2>

      <p className="text-center text-gray-700 mb-4">
        Vui lòng nhập mã OTP được gửi đến email của bạn.
      </p>

      <Form<VerifyOTPForm> layout="vertical" onFinish={handleVerify}>
        <Form.Item
          label={<span className="form-label">Mã OTP</span>}
          name="otp"
          rules={[{ required: true, message: "Vui lòng nhập mã OTP" }]}
        >
          <Input placeholder="Nhập mã OTP" className="form-input" maxLength={6} />
        </Form.Item>

        <Button type="primary" htmlType="submit" block className="form-button">
          Xác nhận
        </Button>

        <p className="text-center mt-4 text-black">
          Chưa nhận được mã?{" "}
          <a onClick={() => navigate("/auth/sendOTP")} className="form-link">
            Gửi lại
          </a>
        </p>
      </Form>
    </div>
  );
};

export default VerifyOTP;
