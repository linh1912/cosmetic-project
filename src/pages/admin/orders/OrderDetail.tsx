import React from "react";
import {
  Card, Descriptions, Table, Typography,  Button, Tag
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { useParams, useNavigate } from "react-router-dom";
import "../../../../public/css/admin.css";

const { Title, Text } = Typography;

type OrderItem = {
  id: string;
  sku: string;
  name: string;
  qty: number;
  price: number;
  subtotal: number;
};

const currency = (n: number) => n.toLocaleString("vi-VN") + " ₫";

const OrderDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const order = {
    id,
    code: "DH-20251001",
    status: "Đang giao",
    payment: "VNPay",
    date: "2025-10-25 09:30",
    customer: {
      name: "Nguyễn Thị Lan",
      phone: "0987654321",
      email: "lan.nguyen@example.com",
      address: "123 Lê Lợi, Hà Nội",
    },
    note: "Giao giờ hành chính.",
  };

  const items: OrderItem[] = [
    { id: "p1", sku: "SKU-001", name: "Serum Vitamin C 10%", qty: 1, price: 420000, subtotal: 420000 },
    { id: "p2", sku: "SKU-002", name: "Sữa rửa mặt dịu nhẹ", qty: 2, price: 200000, subtotal: 400000 },
  ];

  const cols: ColumnsType<OrderItem> = [
    { title: "STT", render: (_, __, i) => i + 1, align: "center", width: 60 },
    { title: "Mã SP", dataIndex: "sku", width: 120 },
    { title: "Tên sản phẩm", dataIndex: "name", width: 260, ellipsis: true },
    { title: "SL", dataIndex: "qty", align: "center", width: 80 },
    { title: "Đơn giá", dataIndex: "price", align: "right", width: 140, render: currency },
    { title: "Tạm tính", dataIndex: "subtotal", align: "right", width: 160, render: currency },
  ];

  const total = items.reduce((s, i) => s + i.subtotal, 0);

  return (
    <div className="admin-page">
      <div className="admin-container">
        {/* HEADER */}
        <Card className="admin-header" bodyStyle={{ padding: "18px 22px" }}>
          <div className="admin-header-row">
            <Button
              className="admin-back"
              type="text"
              onClick={() => navigate("/admin/orders")}
            >
              ⬅️
            </Button>
            <div>
              <Title level={3} className="admin-title">🧾 Chi Tiết Đơn Hàng</Title>
              <Text className="admin-subtitle">Thông tin đầy đủ của đơn hàng {order.code}</Text>
            </div>
          </div>
        </Card>

        {/* BODY */}
        <Card
          className="admin-card"
          bodyStyle={{ padding: "36px 48px", marginTop: 20 }}
        >
          <Descriptions bordered column={2} size="middle" style={{ marginBottom: 24 }}>
            <Descriptions.Item label="Mã đơn">{order.code}</Descriptions.Item>
            <Descriptions.Item label="Ngày tạo">{order.date}</Descriptions.Item>
            <Descriptions.Item label="Trạng thái">
              <Tag
                color={
                  order.status === "Đã thanh toán"
                    ? "green"
                    : order.status === "Đang giao"
                    ? "blue"
                    : order.status === "Chờ xác nhận"
                    ? "gold"
                    : "red"
                }
              >
                {order.status}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Thanh toán">{order.payment}</Descriptions.Item>
            <Descriptions.Item label="Khách hàng" span={2}>
              {order.customer.name} · {order.customer.phone} · {order.customer.email}
              <div>Địa chỉ: {order.customer.address}</div>
            </Descriptions.Item>
            <Descriptions.Item label="Ghi chú" span={2}>{order.note || "—"}</Descriptions.Item>
          </Descriptions>

          <Table<OrderItem>
            rowKey="id"
            columns={cols}
            dataSource={items}
            bordered
            pagination={false}
            footer={() => (
              <div style={{ textAlign: "right", fontWeight: 700 }}>
                Tổng cộng: {currency(total)}
              </div>
            )}
          />

          <div className="admin-actions" style={{ marginTop: 32 }}>
            <Button className="admin-btn-cancel" onClick={() => navigate("/admin/orders")}>
              Quay lại
            </Button>
            <Button
              type="primary"
              className="admin-btn-primary"
              onClick={() => navigate(`/admin/orders/${id}/edit`)}
            >
              Cập nhật đơn hàng
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default OrderDetail;
