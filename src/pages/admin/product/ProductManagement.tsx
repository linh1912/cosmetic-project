import React, { useMemo, useState } from "react";
import {
  Table, Button, Card, Typography, Tag, Space, message,
  Input, Select, Row, Col, DatePicker
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { useNavigate } from "react-router-dom";
import dayjs, { Dayjs } from "dayjs";
import { SearchOutlined } from "@ant-design/icons";

interface Product {
  id: string;
  productName: string;
  description: string;
  price: number;
  stockQuantity: number;
  thumbnail: string;
  isActive: boolean;
  sellerStatus: boolean;
  categoryId: string;
  categoryName: string;
  categoryDescription: string;
  categoryImageUrl: string;
  createdAt: string;
}

const { Title, Text } = Typography;
const currency = (n: number) => n.toLocaleString("vi-VN") + " ₫";
const onlyDate = (d?: string) => (d ? new Date(d).toLocaleDateString("vi-VN") : "—");
const toTime = (d: string) => new Date(d).getTime();

const ProductManagement: React.FC = () => {
  const navigate = useNavigate();

  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "oldest">("newest");
  const [onDay, setOnDay] = useState<Dayjs | null>(null);

  const data: Product[] = [
    {
      id: "SP001",
      productName: "Son môi L'Oreal Rouge lì mịn môi lâu trôi",
      description: "Son lì mịn môi lâu trôi, màu đỏ tươi sang trọng.",
      price: 350000,
      stockQuantity: 120,
      thumbnail: "https://via.placeholder.com/80x80.png?text=Son+L%27Oreal",
      isActive: true,
      sellerStatus: true,
      categoryId: "DM01",
      categoryName: "Trang điểm",
      categoryDescription: "Các sản phẩm trang điểm nổi bật.",
      categoryImageUrl: "",
      createdAt: "2025-10-01T09:30:00.000Z",
    },
  ];

  const filteredSortedData = useMemo(() => {
    const q = query.trim().toLowerCase();

    let arr = data.filter((p) => {
      const matchesText =
        !q ||
        p.productName.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q);

      const t = dayjs(p.createdAt);
      const matchesDay = !onDay || t.isSame(onDay, "day");

      return matchesText && matchesDay;
    });

    arr = arr.sort((a, b) => {
      const diff = toTime(b.createdAt) - toTime(a.createdAt);
      return sortBy === "newest" ? diff : -diff;
    });

    return arr;
  }, [data, query, sortBy, onDay]);

  const columns: ColumnsType<Product> = [
    { title: "STT", render: (_,_r,i) => i + 1, align: "center", width: 60 },
    {
      title: "Ảnh",
      dataIndex: "thumbnail",
      align: "center",
      width: 90,
      render: (url) => (
        <div
          style={{
            width: 50, height: 50, borderRadius: 10,
            background: "#f6f7f9", border: "1px solid #eee",
            overflow: "hidden", margin: "0 auto",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <img src={url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      ),
    },
    {
      title: "Tên sản phẩm",
      dataIndex: "productName",
      align: "left",
      width: 200, // ✅ giảm lại để nằm 1 hàng
      ellipsis: true,
    },
    {
      title: "Danh mục",
      dataIndex: "categoryName",
      align: "center",
      width: 130,
      render: (v) => <Tag color="blue" style={{ borderRadius: 999 }}>{v}</Tag>,
    },
    {
      title: "Giá",
      dataIndex: "price",
      align: "center",
      render: currency,
      width: 120,
    },
    {
      title: "Kho",
      dataIndex: "stockQuantity",
      align: "center",
      width: 80,
    },
    {
      title: "Trạng thái",
      dataIndex: "isActive",
      align: "center",
      width: 110,
      render: (v) => (
        <Tag color={v ? "green" : "red"} style={{ borderRadius: 999 }}>
          {v ? "Đang bán" : "Ngừng"}
        </Tag>
      ),
    },
    {
      title: "Ngày tạo",
      dataIndex: "createdAt",
      align: "center",
      width: 130,
      render: onlyDate,
    },
    {
      title: "",
      align: "center",
      width: 160,
      fixed: "right",
      render: (_, record) => (
        <Space>
          <Button
            style={{ background: "#1677ff", color: "#fff", borderRadius: 8 }}
            onClick={() => navigate(`/admin/products/${record.id}/edit`)}
          >
            Sửa
          </Button>
          <Button
            danger
            style={{
              backgroundColor: "#ff4d4f",
              color: "#fff",
              borderColor: "#ff4d4f",
              borderRadius: 8,
              paddingInline: 12,
            }}
            onClick={() => message.success(`Đã xoá ${record.productName}`)}
          >
            Xoá
          </Button>
        </Space>
      ),
    },
  ];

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
          <Title level={4} style={{ color: "#d02a82", fontWeight: 800, margin: 0 }}>
            QUẢN LÝ SẢN PHẨM
          </Title>
          <Text type="secondary" style={{ color: "#555" }}>
            Danh sách sản phẩm có thể tìm kiếm và sắp xếp.
          </Text>
        </div>
      }
      extra={
        <Space size={8} wrap>
          <Button
            type="primary"
            onClick={() => navigate("/admin/products/create")}
            style={{ borderRadius: 8, background: "#1677ff", fontWeight: 600 }}
          >
            Thêm mới
          </Button>
          <Button
            onClick={() => message.success(`Đã xoá ${selectedKeys.length} sản phẩm`)}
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
      {/* Thanh tìm kiếm + lọc */}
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
            placeholder="Tìm theo tên, mã hoặc danh mục..."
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

      <Table<Product>
        rowKey="id"
        columns={columns}
        dataSource={filteredSortedData}
        bordered
        pagination={{ pageSize: 10 }}
        rowSelection={{
          selectedRowKeys: selectedKeys,
          onChange: setSelectedKeys,
        }}
        scroll={{ x: 1000 }}
        style={{ border: "1.5px solid #bfbfbf" }}
      />
    </Card>
  );
};

export default ProductManagement;
