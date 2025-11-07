import React, { useMemo, useState } from "react";
import {
  Table, Button, Card, Typography, Space, Tag, message,
  Input, Select, Row, Col, DatePicker
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { useNavigate } from "react-router-dom";
import dayjs, { Dayjs } from "dayjs";
import { SearchOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

interface Customer {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  gender: "Nam" | "Nữ";
  status: boolean;
  createdAt: string;
}

const onlyDate = (d?: string) => (d ? new Date(d).toLocaleDateString("vi-VN") : "—");
const toTime = (d: string) => new Date(d).getTime();

const CustomerManagement: React.FC = () => {
  const navigate = useNavigate();

  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "oldest">("newest");
  const [onDay, setOnDay] = useState<Dayjs | null>(null);

  const data: Customer[] = [
    {
      id: "KH001",
      fullName: "Nguyễn Thị Lan",
      email: "lan.nguyen@example.com",
      phone: "0987654321",
      gender: "Nữ",
      status: true,
      createdAt: "2025-10-20T08:20:00.000Z",
    },
    {
      id: "KH002",
      fullName: "Trần Văn Nam",
      email: "nam.tran@example.com",
      phone: "0912345678",
      gender: "Nam",
      status: false,
      createdAt: "2025-09-15T10:00:00.000Z",
    },
  ];

  // ===== Lọc & Sắp xếp =====
  const filteredSortedData = useMemo(() => {
    const q = query.trim().toLowerCase();

    let arr = data.filter((c) => {
      const matchesText =
        !q ||
        c.fullName.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        c.id.toLowerCase().includes(q);

      const t = dayjs(c.createdAt);
      const matchesDay = !onDay || t.isSame(onDay, "day");

      return matchesText && matchesDay;
    });

    arr = arr.sort((a, b) => {
      const diff = toTime(b.createdAt) - toTime(a.createdAt);
      return sortBy === "newest" ? diff : -diff;
    });

    return arr;
  }, [data, query, sortBy, onDay]);

  // ===== Bảng =====
  const columns: ColumnsType<Customer> = [
    { title: "STT", render: (_, __, i) => i + 1, align: "center", width: 60 },
    { title: "Mã KH", dataIndex: "id", align: "center", width: 80 },
    { title: "Họ và tên", dataIndex: "fullName", width: 140, ellipsis: true },
    { title: "Email", dataIndex: "email", width: 200, ellipsis: true },
    { title: "Số điện thoại", dataIndex: "phone", align: "center", width: 130 },
    { title: "Giới tính", dataIndex: "gender", align: "center", width: 90 },
    {
      title: "Trạng thái",
      dataIndex: "status",
      align: "center",
      width: 120,
      render: (v) => (
        <Tag color={v ? "green" : "red"} style={{ borderRadius: 999 }}>
          {v ? "Hoạt động" : "Ngừng"}
        </Tag>
      ),
    },
    {
      title: "Ngày tạo",
      dataIndex: "createdAt",
      align: "center",
      width: 140,
      render: onlyDate,
    },
    {
      title: "",
      align: "center",
      width: 160,
      render: (_, record) => (
        <Space>
          <Button
            style={{ background: "#1677ff", color: "#fff", borderRadius: 8 }}
            onClick={() => navigate(`/admin/customers/${record.id}/edit`)}
          >
            Sửa
          </Button>
          <Button
            danger
            style={{
              borderRadius: 8,
              backgroundColor: "#ff161a",
              color: "#fff",
              borderColor: "#ff161a",
              fontWeight: 600,
            }}
            onClick={() => message.success(`Đã xoá ${record.fullName}`)}
          >
            Xoá
          </Button>
        </Space>
      ),
    },
  ];

  // ===== UI =====
  return (
    <Card
      style={{
        borderRadius: 16,
        boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
        border: "1px solid #e0e0e0",
      }}
      headStyle={{ padding: "16px 20px", borderBottom: "1px solid #f2f3f5" }}
      bodyStyle={{ padding: 16 }}
      title={
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <Title level={4} style={{ margin: 0, fontWeight: 700, color: "#d02a82,",fontSize:27 }}>
            QUẢN LÝ KHÁCH HÀNG
          </Title>
          <Text type="secondary" style={{ color: "#564e53ff",fontSize:18 }}>
            Danh sách khách hàng — tìm kiếm, lọc theo ngày tạo, và sắp xếp theo thời gian.
          </Text>
        </div>
      }
      extra={
        <Space size={8} wrap>
          <Button
            type="primary"
            onClick={() => navigate("/admin/customers/create")}
            style={{ borderRadius: 8, background: "#1677ff", fontWeight: 600 }}
          >
            Thêm mới
          </Button>
          <Button
            onClick={() => message.success(`Đã xoá ${selectedKeys.length} khách hàng`)}
            style={{
              borderRadius: 8,
              backgroundColor: "#ff161a",
              color: "#fff",
              borderColor: "#ff161a",
              fontWeight: 600,
            }}
          >
            Xoá đã chọn
          </Button>
        </Space>
      }
    >
      {/* Thanh tìm kiếm + lọc ngày + sắp xếp */}
      <Row
        gutter={[12, 12]}
        style={{
          marginBottom: 16,
          padding: 12,
          border: "1px solid #e4e4e4",
          borderRadius: 10,
          background: "#fafafa",
        }}
        align="middle"
      >
        <Col xs={24} sm={12} md={12} lg={12}>
          <Input
            size="large"
            placeholder="Tìm theo tên, email, số điện thoại..."
            allowClear
            prefix={<SearchOutlined style={{ color: "#9aa4b2" }} />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              width: "100%",
              fontWeight: 600,
              color: "#140606ff",
              fontSize: 16,
              borderRadius: 8,
            }}
          />
        </Col>

        <Col xs={12} sm={6} md={6} lg={6}>
          <DatePicker
            size="large"
            format="DD/MM/YYYY"
            value={onDay}
            onChange={setOnDay}
            placeholder="Chọn ngày"
            style={{ width: "100%", borderRadius: 8 }}
          />
        </Col>

        <Col xs={12} sm={6} md={6} lg={6}>
          <Select
            size="large"
            value={sortBy}
            onChange={setSortBy}
            options={[
              { value: "newest", label: "Mới nhất" },
              { value: "oldest", label: "Cũ nhất" },
            ]}
            style={{ width: "100%", borderRadius: 8 }}
          />
        </Col>
      </Row>

      <Table<Customer>
        rowKey="id"
        columns={columns}
        dataSource={filteredSortedData}
        bordered
        pagination={{ pageSize: 10 }}
        rowSelection={{
          selectedRowKeys: selectedKeys,
          onChange: setSelectedKeys,
        }}
        style={{ border: "1.5px solid #bfbfbf" }}
        scroll={{ x: 1000 }}
      />
    </Card>
  );
};

export default CustomerManagement;
