import React from "react";
import {
  Card, Form, Input, InputNumber, DatePicker, Select, Button, Typography,  message
} from "antd";
import { ArrowLeftOutlined, SaveOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import "../../../../public/css/admin.css";

const { Title, Text } = Typography;

const PromotionCreate: React.FC = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const submit = async () => {
    const values = await form.validateFields();
    console.log("Create Promotion:", values);
    message.success("Đã tạo mã khuyến mãi");
    navigate("/admin/promotions");
  };

  return (
    <div className="admin-page">
      <div className="admin-container">
        {/* HEADER gradient */}
        <Card className="admin-header" bodyStyle={{ padding: "18px 22px" }}>
          <div className="admin-header-row">
            <Button className="admin-back" type="text" icon={<ArrowLeftOutlined style={{ color: "#fff", fontSize: 18 }} />}
              onClick={() => navigate("/admin/promotions")}
            />
            <div>
              <Title level={3} className="admin-title">🏷️ Thêm Khuyến Mãi</Title>
              <Text className="admin-subtitle">Điền thông tin cơ bản để tạo mã giảm giá</Text>
            </div>
          </div>
        </Card>
        {/* BODY card trắng, padding rộng 2 bên */}
        <Card className="admin-card" bodyStyle={{ padding: "36px 48px" }}>
          <Form form={form} layout="vertical" onFinish={submit}
            initialValues={{ status: "Active" }}
          >
            {/* Hàng 1: Mã + Trạng thái */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Form.Item name="code" label="Mã khuyến mãi" rules={[{ required: true, message: "Nhập mã" }]}>
                <Input size="large" placeholder="VD: BEAUTY10" />
              </Form.Item>
              <Form.Item name="status" label="Trạng thái" rules={[{ required: true }]}>
                <Select size="large" placeholder="Chọn trạng thái">
                  <Select.Option value="Active">Hoạt động</Select.Option>
                  <Select.Option value="Inactive">Không hoạt động</Select.Option>
                  <Select.Option value="Expired">Hết hạn</Select.Option>
                </Select>
              </Form.Item>
            </div>
            {/* Hàng 2: Mô tả (full width) */}
            <Form.Item name="description" label="Mô tả" rules={[{ required: true }]}>
              <Input.TextArea rows={4} placeholder="Mô tả ngắn cho người dùng" />
            </Form.Item>
            {/* Hàng 3: % giảm + Đơn tối thiểu */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Form.Item name="discountPercent" label="Giảm (%)" rules={[{ required: true }]}>
                <InputNumber min={0} max={100} style={{ width: "100%" }} />
              </Form.Item>
              <Form.Item name="minOrderValue" label="Đơn tối thiểu (₫)" rules={[{ required: true }]}>
                <InputNumber min={0} step={1000} style={{ width: "100%" }} />
              </Form.Item>
            </div>
            {/* Hàng 4: Số lượng mã + Ngày bắt đầu */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Form.Item name="quantityLimit" label="Số lượng mã" rules={[{ required: true }]}>
                <InputNumber min={1} style={{ width: "100%" }} />
              </Form.Item>
              <Form.Item name="startDate" label="Ngày bắt đầu" rules={[{ required: true }]}>
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>
            </div>
            {/* Hàng 5: Ngày kết thúc (đẩy sang phải cân cột) */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div />
              <Form.Item name="endDate" label="Ngày kết thúc" rules={[{ required: true }]}>
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>
            </div>

            {/* Actions */}
            <div className="admin-actions">
              <Button className="admin-btn-cancel" onClick={() => navigate("/admin/promotions")}>
                Hủy
              </Button>
              <Button type="primary" className="admin-btn-primary" icon={<SaveOutlined />} htmlType="submit">
                Tạo mới
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default PromotionCreate;
