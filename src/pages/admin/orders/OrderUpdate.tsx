import React, { useState } from "react";
import { Card, Form, Select, Input, Button, Typography, message } from "antd";
import { ArrowLeftOutlined, SaveOutlined } from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import "../../../../public/css/admin.css";

const { Title, Text } = Typography;
const { TextArea } = Input;

/** Union cho các trường chọn */
type OrderStatus = "Chờ xác nhận" | "Đang giao" | "Đã thanh toán" | "Đã hủy";
type PaymentMethod = "COD" | "VNPay" | "Momo";

/** Options gọn, đúng kiểu */
const STATUS_OPTIONS: { value: OrderStatus; label: string }[] = [
  { value: "Chờ xác nhận", label: "Chờ xác nhận" },
  { value: "Đang giao", label: "Đang giao" },
  { value: "Đã thanh toán", label: "Đã thanh toán" },
  { value: "Đã hủy", label: "Đã hủy" },
];

const PAYMENT_OPTIONS: { value: PaymentMethod; label: string }[] = [
  { value: "COD", label: "COD" },
  { value: "VNPay", label: "VNPay" },
  { value: "Momo", label: "Momo" },
];

const OrderUpdate: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);

  const initialValues = {
    status: "Đang giao" as OrderStatus,
    payment: "VNPay" as PaymentMethod,
    note: "",
  };

  /** ✔️ Không dùng validateFields, nhận payload trực tiếp từ onFinish */
  const onSubmit = async (payload: {
    status: OrderStatus;
    payment: PaymentMethod;
    note?: string;
  }): Promise<void> => {
    try {
      setSubmitting(true);
      // Giả lập call API
      await new Promise((r) => setTimeout(r, 600));
      console.log("Update order:", payload);
      message.success(`✅ Đơn ${id} đã được cập nhật!`);
      navigate(`/admin/orders/${id}`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Vui lòng kiểm tra lại thông tin!";
      message.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-container">
        {/* Header */}
        <Card className="admin-header" bodyStyle={{ padding: "18px 22px" }}>
          <div className="admin-header-row">
            <Button
              className="admin-back"
              type="text"
              icon={<ArrowLeftOutlined style={{ color: "#fff", fontSize: 18 }} />}
              onClick={() => navigate("/admin/orders")}
            />
            <div>
              <Title level={3} className="admin-title">🚚 Cập Nhật Đơn Hàng</Title>
              <Text className="admin-subtitle">
                Thay đổi trạng thái hoặc phương thức thanh toán của đơn hàng
              </Text>
            </div>
          </div>
        </Card>

        {/* Form (cách header 20px, căn giữa, ít lỗi type) */}
        <Card className="admin-card" bodyStyle={{ padding: "40px 48px", marginTop: 20 }}>
          <Form
            form={form}
            layout="vertical"
            initialValues={initialValues}
            onFinish={onSubmit}
            style={{ maxWidth: 640, margin: "0 auto" }}
            disabled={submitting}
          >
            <Form.Item
              name="status"
              label="Trạng thái đơn hàng"
              rules={[{ required: true, message: "Vui lòng chọn trạng thái đơn hàng" }]}
            >
              <Select
                size="large"
                options={STATUS_OPTIONS}
                placeholder="Chọn trạng thái..."
              />
            </Form.Item>

            <Form.Item
              name="payment"
              label="Phương thức thanh toán"
              rules={[{ required: true, message: "Vui lòng chọn phương thức thanh toán" }]}
            >
              <Select
                size="large"
                options={PAYMENT_OPTIONS}
                placeholder="Chọn phương thức..."
              />
            </Form.Item>

            <Form.Item name="note" label="Ghi chú đơn hàng">
              <TextArea rows={4} placeholder="Ghi chú nội bộ hoặc yêu cầu của khách..." />
            </Form.Item>

            <div className="admin-actions">
              <Button className="admin-btn-cancel" onClick={() => navigate(-1)} disabled={submitting}>
                Hủy
              </Button>
              <Button
                type="primary"
                className="admin-btn-primary"
                icon={<SaveOutlined />}
                htmlType="submit"
                loading={submitting}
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

export default OrderUpdate;
