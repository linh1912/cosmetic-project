import React, { useState } from "react";
import { Card, Form, Input, Button, Typography, message } from "antd";
import { ArrowLeftOutlined, SaveOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import "../../../../public/css/admin.css";

const { Title, Text } = Typography;

const BannerCreate: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async () => {
    try {
      setSubmitting(true);
      const values = await form.validateFields();
      message.success(`Đã tạo banner ${values.id} thành công!`);
      navigate("/admin/banners");
    } catch {
      message.error("Vui lòng kiểm tra dữ liệu");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-container">

        {/* HEADER */}
        <Card className="admin-header" bodyStyle={{ padding: "18px 22px" }}>
          <div className="admin-header-row">
            <Button className="admin-back" type="text" icon={<ArrowLeftOutlined style={{ color: "#fff", fontSize: 18 }} />} onClick={() => navigate("/admin/banners")} />
            <div>
              <Title level={3} className="admin-title">🖼️ Thêm Banner</Title>
              <Text className="admin-subtitle">Điền thông tin để tạo banner mới</Text>
            </div>
          </div>
        </Card>

        {/* BODY */}
        <Card className="admin-card" bodyStyle={{ padding: 28 }}>
          <Form form={form} layout="vertical" onFinish={onSubmit}>
            <Form.Item name="id" label="Mã banner" rules={[{ required: true, message: "Nhập mã banner" }]}>
              <Input placeholder="VD: BN001" />
            </Form.Item>
            <Form.Item name="imageUrl" label="Đường dẫn hình ảnh" rules={[{ required: true, message: "Nhập link ảnh" }]}>
              <Input placeholder="https://example.com/banner.png" />
            </Form.Item>
            <Form.Item name="pageName" label="Tên trang hiển thị" rules={[{ required: true, message: "Nhập tên trang" }]}>
              <Input placeholder="Trang chủ / Sản phẩm / ..." />
            </Form.Item>
            <Form.Item name="linkUrl" label="Liên kết web" rules={[{ required: true, message: "Nhập liên kết" }]}>
              <Input placeholder="https://..." />
            </Form.Item>
            <Form.Item name="productId" label="ID sản phẩm liên kết" rules={[{ required: true, message: "Nhập ID sản phẩm" }]}>
              <Input placeholder="VD: SP001" />
            </Form.Item>

            <div className="admin-actions">
              <Button className="admin-btn-cancel" onClick={() => navigate(-1)}>Hủy</Button>
              <Button type="primary" className="admin-btn-primary" icon={<SaveOutlined />} htmlType="submit" loading={submitting}>
                Lưu
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default BannerCreate;
