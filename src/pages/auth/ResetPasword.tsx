import React from "react";
import { Form, Input, Button } from "antd";
import { useNavigate } from "react-router-dom";
import "../../components/auth.css";


interface ResetPasswordForm {
  password: string;
  confirmPassword: string;
}

const ResetPasswordForm: React.FC = () => {
  const navigate = useNavigate();

  const handleReset = (values: ResetPasswordForm) => {
    console.log("Đặt lại mật khẩu:", values);
    navigate("/auth/login");
  };

  return (
    <div className="auth-form">
      <h2 className="form-title">Đặt lại mật khẩu</h2>

      <Form<ResetPasswordForm> layout="vertical" onFinish={handleReset}>
        <Form.Item
          label={<span className="form-label">Mật khẩu mới</span>}
          name="password"
          rules={[{ required: true, message: "Vui lòng nhập mật khẩu mới" }]}
        >
          <Input.Password placeholder="Nhập mật khẩu mới" className="form-input" />
        </Form.Item>

        <Form.Item
          label={<span className="form-label">Xác nhận mật khẩu</span>}
          name="confirmPassword"
          dependencies={["password"]}
          rules={[
            { required: true, message: "Vui lòng nhập lại mật khẩu" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("password") === value) {
                  return Promise.resolve();
                }
                return Promise.reject("Mật khẩu không khớp!");
              },
            }),
          ]}
        >
          <Input.Password placeholder="Nhập lại mật khẩu" className="form-input" />
        </Form.Item>

        <Button type="primary" htmlType="submit" block className="form-button">
          Xác nhận
        </Button>
      </Form>
    </div>
  );
};

export default ResetPasswordForm;
