import React, { useEffect } from "react";
import {
  Card, Form, Input, InputNumber, DatePicker, Select, Button, Typography, message
} from "antd";
import { ArrowLeftOutlined, SaveOutlined } from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import "../../../../public/css/admin.css";

const { Title, Text } = Typography;

const PromotionEdit: React.FC = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  // Nạp dữ liệu mock để sửa
  useEffect(() => {
    form.setFieldsValue({
      id,
      code: "BEAUTY10",
      description: "Giảm 10% cho đơn từ 300.000đ",
      discountPercent: 10,
      minOrderValue: 300000,
      quantityLimit: 500,
      status: "Active",
      startDate: null,
      endDate: null,
    });
  }, [form, id]);

  const submit = async () => {
    const values = await form.validateFields();
    console.log("Edit Promotion:", { id, ...values });
    message.success("Đã lưu thay đổi");
    navigate("/admin/promotions");
  };

  return (
    <div className="admin-page">
      <div className="admin-container">

        {/* HEADER gradient */}
        <Card className="admin-header" bodyStyle={{ padding: "18px 22px" }}>
          <div className="admin-header-row">
            <Button
              className="admin-back"
              type="text"
              icon={<ArrowLeftOutlined style={{ color: "#fff", fontSize: 18 }} />}
              onClick={() => navigate("/admin/promotions")}
            />
            <div>
              <Title level={3} className="admin-title">🏷️ Chỉnh Sửa Khuyến Mãi</Title>
              <Text className="admin-subtitle">Cập nhật thông tin chi tiết của mã giảm giá</Text>
            </div>
          </div>
        </Card>

        {/* BODY card trắng, padding rộng 2 bên */}
        <Card className="admin-card" bodyStyle={{ padding: "36px 48px" }}>
          <Form form={form} layout="vertical" onFinish={submit}>
            {/* Hàng 1: Mã + Trạng thái */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Form.Item label="Mã khuyến mãi" name="code" rules={[{ required: true }]}>
                <Input size="large" />
              </Form.Item>

              <Form.Item label="Trạng thái" name="status" rules={[{ required: true }]}>
                <Select size="large">
                  <Select.Option value="Active">Hoạt động</Select.Option>
                  <Select.Option value="Inactive">Không hoạt động</Select.Option>
                  <Select.Option value="Expired">Hết hạn</Select.Option>
                </Select>
              </Form.Item>
            </div>

            {/* Hàng 2: Mô tả (full width) */}
            <Form.Item label="Mô tả" name="description" rules={[{ required: true }]}>
              <Input.TextArea rows={4} />
            </Form.Item>

            {/* Hàng 3: % giảm + Đơn tối thiểu */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Form.Item label="Giảm (%)" name="discountPercent" rules={[{ required: true }]}>
                <InputNumber min={0} max={100} style={{ width: "100%" }} />
              </Form.Item>
              <Form.Item label="Đơn tối thiểu (₫)" name="minOrderValue" rules={[{ required: true }]}>
                <InputNumber min={0} step={1000} style={{ width: "100%" }} />
              </Form.Item>
            </div>

            {/* Hàng 4: Số lượng mã + Ngày bắt đầu */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Form.Item label="Số lượng mã" name="quantityLimit" rules={[{ required: true }]}>
                <InputNumber min={1} style={{ width: "100%" }} />
              </Form.Item>
              <Form.Item label="Ngày bắt đầu" name="startDate">
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>
            </div>

            {/* Hàng 5: Ngày kết thúc (đẩy sang phải) */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div />
              <Form.Item label="Ngày kết thúc" name="endDate">
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>
            </div>

            {/* Actions */}
            <div className="admin-actions">
              <Button className="admin-btn-cancel" onClick={() => navigate("/admin/promotions")}>
                Hủy
              </Button>
              <Button
                type="primary"
                className="admin-btn-primary"
                icon={<SaveOutlined />}
                htmlType="submit"
              >
                Lưu thay đổi
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default PromotionEdit;
