import React from "react";
import { Modal, Form, Input, Button } from "antd";

interface SignInModalProps {
  show: boolean;
  onClose: () => void;
}

const SignInModal: React.FC<SignInModalProps> = ({ show, onClose }) => {
  return (
    <Modal
      open={show}
      onCancel={onClose}
      footer={null}
      centered
      title="Đăng nhập"
    >
      <Form
        layout="vertical"
        onFinish={(values) => {
          console.log("Đăng nhập:", values);
          onClose();
        }}
      >
        <Form.Item
          label="Email"
          name="email"
          rules={[{ required: true, message: "Vui lòng nhập email" }]}
        >
          <Input placeholder="Nhập email" />
        </Form.Item>

        <Form.Item
          label="Mật khẩu"
          name="password"
          rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}
        >
          <Input.Password placeholder="Nhập mật khẩu" />
        </Form.Item>

        <Button type="primary" htmlType="submit" block>
          Đăng nhập
        </Button>
      </Form>
    </Modal>
  );
};

export default SignInModal;
