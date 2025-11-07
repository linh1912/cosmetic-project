// pages/admin/orders/OrderManagement.tsx
import React, { useMemo, useState } from "react";
import {
  Table, Card, Typography, Tag, Select, Input, Button, Space, message
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { ReloadOutlined, CheckCircleOutlined, EyeOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Title } = Typography;
const { Option } = Select;

type PaymentMethod = "COD" | "VNPay" | "Momo";
type OrderStatus = "Chờ xác nhận" | "Đang giao" | "Đã thanh toán" | "Đã hủy";

interface Order {
  id: string;
  code: string;
  customerName: string;
  total: number;
  status: OrderStatus;
  date: string;
  payment: PaymentMethod;
}

const currency = (n: number) => n.toLocaleString("vi-VN") + " ₫";

const OrderManagement: React.FC = () => {
  const navigate = useNavigate();

  const [filterStatus, setFilterStatus] = useState<OrderStatus | undefined>(undefined);
  const [search, setSearch] = useState("");
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

  const allOrders: Order[] = useMemo(
    () => [
      { id: "O001", code: "DH-20251001", customerName: "Nguyễn Thị Lan", total: 820000, status: "Đã thanh toán", date: "2025-10-25 09:30", payment: "VNPay" },
      { id: "O002", code: "DH-20251002", customerName: "Trần Văn Hùng",    total: 560000, status: "Đang giao",     date: "2025-10-26 15:00", payment: "COD" },
      { id: "O003", code: "DH-20251003", customerName: "Phạm Thu Trang",    total: 450000, status: "Chờ xác nhận", date: "2025-10-27 19:30", payment: "Momo" },
      { id: "O004", code: "DH-20251004", customerName: "Nguyễn Minh Tuấn",  total: 370000, status: "Đã hủy",        date: "2025-10-28 12:00", payment: "COD" },
    ],
    []
  );

  const filtered = allOrders.filter(
    (o) =>
      (!filterStatus || o.status === filterStatus) &&
      (o.customerName.toLowerCase().includes(search.toLowerCase()) ||
        o.code.toLowerCase().includes(search.toLowerCase()))
  );

  const columns: ColumnsType<Order> = [
    { title: "STT", render: (_,_r,i) => i + 1, align: "center", width: 60 },
    { title: "Mã đơn", dataIndex: "code", align: "center", width: 130 },
    { title: "Khách hàng", dataIndex: "customerName", width: 160, ellipsis: true },
    { title: "Tổng tiền", dataIndex: "total", align: "center", render: currency, width: 120 },
    {
      title: "Thanh toán", dataIndex: "payment", align: "center", width: 110,
      render: (p: PaymentMethod) => <Tag color={p === "VNPay" ? "blue" : p === "Momo" ? "purple" : "orange"}>{p}</Tag>,
    },
    {
      title: "Trạng thái", dataIndex: "status", align: "center", width: 130,
      render: (s: OrderStatus) => {
        const colorMap: Record<OrderStatus, string> = {
          "Chờ xác nhận": "gold", "Đang giao": "blue", "Đã thanh toán": "green", "Đã hủy": "red",
        };
        return <Tag color={colorMap[s]}>{s}</Tag>;
      },
    },
    { title: "Ngày tạo", dataIndex: "date", align: "center", width: 180 },
    {
      title: "", align: "center", width: 140, fixed: "right",
      render: (_, r) => (
        <Button
          icon={<EyeOutlined />}
          onClick={() => navigate(`/admin/orders/${r.id}`)}
          style={{ borderRadius: 8 }}
        >
          Xem chi tiết
        </Button>
      ),
    },
  ];

  const handleUpdateStatus = () => {
    if (selectedKeys.length === 0) return;
    message.success(`Đã cập nhật trạng thái cho ${selectedKeys.length} đơn hàng`);
  };

  return (
    <div style={{ padding: 10 }}>
      <Card
        style={{ borderRadius: 12, boxShadow: "0 4px 10px rgba(0,0,0,0.05)" }}
        title={<Title level={4} style={{ margin: 0, fontWeight: 700, color: "#d02a82,",fontSize:27 }}>QUẢN LÝ ĐƠN HÀNG</Title>}
      >
        {/* Bộ lọc + Toolbar bên phải (đã bỏ nút Hủy đơn) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: 8,
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <Space wrap>
            <Select
              allowClear placeholder="Lọc theo trạng thái"
              value={filterStatus}
              onChange={(v) => setFilterStatus(v as OrderStatus | undefined)}
              style={{ width: 200 }}
            >
              <Option value="Chờ xác nhận">Chờ xác nhận</Option>
              <Option value="Đang giao">Đang giao</Option>
              <Option value="Đã thanh toán">Đã thanh toán</Option>
              <Option value="Đã hủy">Đã hủy</Option>
            </Select>

            <Input.Search
              placeholder="Tìm theo tên hoặc mã đơn"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: 260 }}
              allowClear
            />

            <Button icon={<ReloadOutlined />} onClick={() => { setFilterStatus(undefined); setSearch(""); }}>
              Làm mới
            </Button>
          </Space>

          <Space>
            <Button
              icon={<CheckCircleOutlined />}
              disabled={selectedKeys.length === 0}
              onClick={handleUpdateStatus}
              style={{ borderRadius: 8, backgroundColor: "#52c41a", color: "#fff", borderColor: "#52c41a" }}
            >
              Cập nhật trạng thái
            </Button>
          </Space>
        </div>

        <Table
          rowKey="id"
          columns={columns}
          dataSource={filtered}
          bordered
          pagination={{ pageSize: 8 }}
          rowSelection={{ selectedRowKeys: selectedKeys, onChange: setSelectedKeys }}
          onRow={(record) => ({
            onDoubleClick: () => navigate(`/admin/orders/${record.id}`),
          })}
        />
      </Card>
    </div>
  );
};

export default OrderManagement;
