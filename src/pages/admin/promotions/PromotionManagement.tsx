import React, { useMemo, useState } from "react";
import { Card, Table, Tag, Button, Typography, Space, Input, Select, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useNavigate } from "react-router-dom";
import { EditOutlined, DeleteOutlined, PlusOutlined, ReloadOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;
const { Option } = Select;

type Promotion = {
  id: string;
  code: string;
  description: string;
  discountPercent: number;
  minOrderValue: number;
  quantityLimit: number;
  usedQuantity: number;
  startDate: string; // ISO
  endDate: string;   // ISO
  status: "Active" | "Inactive" | "Expired";
};

const fmt = (n: number) => n.toLocaleString("vi-VN") + " ₫";

const seed: Promotion[] = [
  {
    id: "KM001",
    code: "BEAUTY10",
    description: "Giảm 10% cho đơn từ 300.000đ",
    discountPercent: 10,
    minOrderValue: 300000,
    quantityLimit: 500,
    usedQuantity: 121,
    startDate: "2025-10-01",
    endDate: "2025-11-30",
    status: "Active",
  },
  {
    id: "KM002",
    code: "PINK20",
    description: "Giảm 20% Son môi – đơn từ 500.000đ",
    discountPercent: 20,
    minOrderValue: 500000,
    quantityLimit: 200,
    usedQuantity: 200,
    startDate: "2025-08-01",
    endDate: "2025-09-15",
    status: "Expired",
  },
];

const PromotionManagement: React.FC = () => {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<string | undefined>(undefined);
  const [selected, setSelected] = useState<React.Key[]>([]);

  const data = useMemo(
    () =>
      seed.filter(
        (p) =>
          (!status || p.status === status) &&
          (p.code.toLowerCase().includes(q.toLowerCase()) ||
            p.description.toLowerCase().includes(q.toLowerCase()))
      ),
    [q, status]
  );

  const columns: ColumnsType<Promotion> = [
    { title: "STT", render: (_, __, i) => i + 1, align: "center", width: 60 },
    { title: "Mã KM", dataIndex: "code", align: "center", width: 120 },
    { title: "Mô tả", dataIndex: "description" },
    {
      title: "Giảm (%)",
      dataIndex: "discountPercent",
      align: "center",
      width: 100,
      render: (v) => <b>{v}%</b>,
    },
    {
      title: "Đơn tối thiểu",
      dataIndex: "minOrderValue",
      align: "center",
      width: 140,
      render: fmt,
    },
    {
      title: "Số lượng / Đã dùng",
      align: "center",
      width: 160,
      render: (_, r) => (
        <span>
          <b>{r.usedQuantity}</b> / {r.quantityLimit}
        </span>
      ),
    },
    {
      title: "Hiệu lực",
      align: "center",
      width: 210,
      render: (_, r) =>
        `${new Date(r.startDate).toLocaleDateString()} - ${new Date(r.endDate).toLocaleDateString()}`,
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      align: "center",
      width: 130,
      render: (s) => (
        <Tag color={s === "Active" ? "green" : s === "Expired" ? "red" : "default"}>
          {s === "Active" ? "Hoạt động" : s === "Expired" ? "Hết hạn" : "Không hoạt động"}
        </Tag>
      ),
    },
    {
      title: "Thao tác",
      align: "center",
      width: 180,
      render: (_, r) => (
        <Space>
          <Button
            type="primary"
            icon={<EditOutlined />}
            style={{ borderRadius: 8, background: "#1677ff" }}
            onClick={() => navigate(`/admin/promotions/${r.id}/edit`)}
          >
            Sửa
          </Button>
          <Button
            icon={<DeleteOutlined />}
            style={{ borderRadius: 8, background: "#ff161a", color: "#fff", borderColor: "#ff161a" }}
            onClick={() => message.success(`Đã xoá mã ${r.code}`)}
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 10 }}>
      <Card
        style={{ borderRadius: 12, boxShadow: "0 4px 10px rgba(0,0,0,0.05)" }}
        title={
          <>
            <Title level={4} style={{ margin: 0, fontWeight: 700, color: "#d02a82,",fontSize:27 }}>
              QUẢN LÝ KHUYẾN MÃI
            </Title>
            <Text type="secondary" style={{ color: "#564e53ff",fontSize:18 }}>Danh sách và trạng thái các mã giảm giá trong hệ thống.</Text>
          </>
        }
        extra={
          <Space>
            <Input.Search
              placeholder="Tìm mã hoặc mô tả"
              allowClear
              value={q}
              onChange={(e) => setQ(e.target.value)}
              style={{ width: 220 }}
            />
            <Select
              allowClear
              placeholder="Trạng thái"
              value={status}
              onChange={setStatus}
              style={{ width: 160 }}
            >
              <Option value="Active">Hoạt động</Option>
              <Option value="Inactive">Không hoạt động</Option>
              <Option value="Expired">Hết hạn</Option>
            </Select>
            <Button
              icon={<ReloadOutlined />}
              onClick={() => {
                setQ("");
                setStatus(undefined);
                setSelected([]);
                message.success("Đã làm mới bộ lọc");
              }}
            >
              Làm mới
            </Button>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              style={{ borderRadius: 8, background: "#1677ff" }}
              onClick={() => navigate("/admin/promotions/create")}
            >
              Thêm mã
            </Button>
          </Space>
        }
      >
        <Table
          rowKey="id"
          columns={columns}
          dataSource={data}
          bordered
          pagination={{ pageSize: 8 }}
          rowSelection={{
            selectedRowKeys: selected,
            onChange: setSelected,
          }}
        />
      </Card>
    </div>
  );
};

export default PromotionManagement;
