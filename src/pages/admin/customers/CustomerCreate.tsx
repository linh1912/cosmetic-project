import React from "react";
import { Card, Form, Input, Button, Switch, Typography, Select, message } from "antd";
import { ArrowLeftOutlined, SaveOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import "../../../../public/css/admin.css";

const { Title, Text } = Typography;

interface CustomerCreateValues {
  fullName: string;
  email: string;
  phone: string;
  gender: "Nam" | "Nữ";
  status: boolean;
}

const CustomerCreate: React.FC = () => {
  const [form] = Form.useForm<CustomerCreateValues>();
  const navigate = useNavigate();

  const onSubmit = async (values: CustomerCreateValues): Promise<void> => {
    console.log("New Customer:", values);
    message.success("Đã thêm khách hàng mới!");
    navigate("/admin/customers");
  };

  return (
    <div className="admin-page">
      <div className="admin-container">
        {/* Header gradient */}
        <Card className="admin-header" bodyStyle={{ padding: "22px 26px" }}>
          <div className="admin-header-row">
            <Button
              className="admin-back"
              type="text"
              icon={<ArrowLeftOutlined style={{ fontSize: 18, color: "#fff" }} />}
              onClick={() => navigate("/admin/customers")}
            />
            <div>
              <Title level={3} className="admin-title">👤 Thêm Khách Hàng</Title>
              <Text className="admin-subtitle">Điền thông tin để thêm khách hàng mới</Text>
            </div>
          </div>
        </Card>

        {/* Form chính */}
        <Card className="admin-card" bodyStyle={{ padding: "40px 48px", marginTop: 20 }}>
          <Form<CustomerCreateValues>
            form={form}
            layout="vertical"
            onFinish={onSubmit}
            style={{ maxWidth: 720, margin: "0 auto" }}
            initialValues={{ status: true }}
          >
            <Form.Item
              name="fullName"
              label="Họ và tên"
              rules={[{ required: true, message: "Vui lòng nhập họ tên khách hàng" }]}
            >
              <Input size="large" placeholder="VD: Nguyễn Văn A" />
            </Form.Item>

            <Form.Item
              name="email"
              label="Email"
              rules={[{ type: "email", required: true, message: "Vui lòng nhập email hợp lệ" }]}
            >
              <Input size="large" placeholder="vd: khachhang@gmail.com" />
            </Form.Item>

            <Form.Item
              name="phone"
              label="Số điện thoại"
              rules={[{ required: true, message: "Nhập số điện thoại" }]}
            >
              <Input size="large" placeholder="VD: 0912345678" />
            </Form.Item>

            <Form.Item
              name="gender"
              label="Giới tính"
              rules={[{ required: true, message: "Chọn giới tính" }]}
            >
              <Select size="large" placeholder="Chọn giới tính">
                <Select.Option value="Nam">Nam</Select.Option>
                <Select.Option value="Nữ">Nữ</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item name="status" label="Trạng thái" valuePropName="checked">
              <Switch checkedChildren="Hoạt động" unCheckedChildren="Ngừng" />
            </Form.Item>

            <div className="admin-actions">
              <Button className="admin-btn-cancel" onClick={() => navigate("/admin/customers")}>
                Hủy
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                icon={<SaveOutlined />}
                className="admin-btn-primary"
              >
                Tạo mới
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default CustomerCreate;
