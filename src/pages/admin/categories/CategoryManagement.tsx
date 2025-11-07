import React, { useMemo, useState } from "react";
import {
  Table, Button, Card, Typography, Tag, message,
  Space, Input, Select, Row, Col, DatePicker
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { useNavigate } from "react-router-dom";
import dayjs, { Dayjs } from "dayjs";
import "../../../../public/css/admin.css";

type ID = string;
type Category = {
  id: ID;
  categoryName: string;
  image: string;
  parentId?: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

const { Title, Text } = Typography;
const { Search } = Input;

const onlyDate = (d?: string) => (d ? new Date(d).toLocaleDateString("vi-VN") : "—");
const toTime = (d: string) => new Date(d).getTime();

const CategoryManagement: React.FC = () => {
  const navigate = useNavigate();

  // ==== STATE ====
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "oldest">("newest");
  const [onDay, setOnDay] = useState<Dayjs | null>(null);

  // ==== MOCK DATA ====
  const data: Category[] = [
    {
      id: "DM01",
      categoryName: "Chăm sóc da",
      image:
        "https://cdn.tgdd.vn/Products/Images/2002/282661/nuoc-hoa-hong-la-roche-posay-400ml-040323-041406-600x600.jpg",
      parentId: null,
      isActive: true,
      createdAt: "2025-10-01T09:30:00.000Z",
      updatedAt: "2025-10-20T11:05:00.000Z",
    },
  
  ];

  // ==== FILTER + SORT ====
  const filteredSortedData = useMemo(() => {
    const q = query.trim().toLowerCase();

    let arr = data.filter((c) => {
      const matchesText =
        !q ||
        c.categoryName.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        (c.parentId ?? "").toLowerCase().includes(q);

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

  // ==== TABLE COLUMNS ====
  const columns: ColumnsType<Category> = [
    { title: "STT", width: 70, align: "center", render: (_, __, i) => i + 1 },
    {
      title: "Ảnh",
      dataIndex: "image",
      width: 90,
      align: "center",
      render: (url: string) => (
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 10,
            background: "#f6f7f9",
            border: "1px solid #d9d9d9",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginInline: "auto",
          }}
        >
          {url ? (
            <img
              src={url}
              alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <Text type="secondary" style={{ fontSize: 11 }}>
              N/A
            </Text>
          )}
        </div>
      ),
    },
    {
      title: "Tên danh mục",
      dataIndex: "categoryName",
      width: 220,
      align: "center",
      ellipsis: true,
    },
    {
      title: "Danh mục cha",
      dataIndex: "parentId",
      width: 160,
      align: "center",
      render: (v?: string | null) =>
        v ? (
          <Tag color="blue" style={{ borderRadius: 999 }}>
            {v}
          </Tag>
        ) : (
          <Text type="secondary">(Gốc)</Text>
        ),
    },
    {
      title: "Hiển thị",
      dataIndex: "isActive",
      width: 110,
      align: "center",
      render: (b: boolean) => (
        <Tag color={b ? "green" : "red"} style={{ borderRadius: 999 }}>
          {b ? "Hiện" : "Ẩn"}
        </Tag>
      ),
    },
    {
      title: "Ngày tạo",
      dataIndex: "createdAt",
      width: 140,
      align: "center",
      render: onlyDate,
    },
    {
      title: "Ngày cập nhật",
      dataIndex: "updatedAt",
      width: 140,
      align: "center",
      render: onlyDate,
    },
    {
      title: "",
      key: "actions",
      width: 170,
      align: "center",
      fixed: "right",
      render: (_: unknown, r) => (
        <Space>
          <Button
            style={{
              backgroundColor: "#1677ff",
              color: "#fff",
              borderRadius: 8,
              paddingInline: 12,
            }}
            onClick={() => navigate(`/admin/categories/${r.id}/edit`)}
          >
            Sửa
          </Button>
          <Button
            danger
            style={{
              backgroundColor: "#ff4d4f",
              color: "#fff",
              borderRadius: 8,
              paddingInline: 12,
            }}
            onClick={() => message.success(`Đã xoá: ${r.categoryName}`)}
          >
            Xoá
          </Button>
        </Space>
      ),
    },
  ];

  // ==== ACTIONS ====
  const rowSelection = { selectedRowKeys, onChange: (keys: React.Key[]) => setSelectedRowKeys(keys) };
  const handleDeleteSelected = () => {
    if (!selectedRowKeys.length) return message.warning("Chưa chọn mục nào để xoá");
    message.success(`Đã xoá ${selectedRowKeys.length} danh mục`);
    setSelectedRowKeys([]);
  };

  // ==== UI ====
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
          <Title level={4} style={{ margin: 0, fontWeight: 700, color: "#da147dff,",fontSize:27 }}>
            QUẢN LÝ DANH MỤC SẢN PHẨM
          </Title>
          <Text type="secondary" style={{ color: "#564e53ff",fontSize:18 }}>
            Danh sách danh mục sản phẩm
          </Text>
        </div>
      }
      extra={
        <Space size={8} wrap>
          <Button
            type="primary"
            style={{ borderRadius: 8, fontWeight: 500 }}
            onClick={() => navigate("/admin/categories/create")}
          >
            Thêm mới
          </Button>
          <Button
            style={{
              backgroundColor: "#ff4d4f",
              color: "#fff",
              borderRadius: 8,
              fontWeight: 500,
              borderColor: "#ff4d4f",
            }}
            onClick={handleDeleteSelected}
          >
            Xoá đã chọn
          </Button>
        </Space>
      }
    >
      {/* === TOOLBAR: 1 hàng: Tìm kiếm | Ngày | Sắp xếp === */}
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
        <Col xs={24} sm={12} md={10} lg={10}>
          <Search
            placeholder=" Tìm theo tên, mã hoặc danh mục cha..."
            allowClear
            onSearch={setQuery}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              width: "100%",
              fontWeight: 600,
              color:"#140606ff",
              fontSize:16,
              borderRadius: 8,
            }}
          />
        </Col>
        <Col xs={12} sm={6} md={6} lg={6}>
          <DatePicker
            format="DD/MM/YYYY"
            value={onDay}
            onChange={setOnDay}
            placeholder="Chọn ngày"
            style={{ width: "100%", borderRadius: 8 }}
          />
        </Col>
        <Col xs={12} sm={6} md={6} lg={6}>
          <Select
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

      <Table<Category>
        size="middle"
        rowKey="id"
        columns={columns}
        dataSource={filteredSortedData}
        bordered
        rowSelection={rowSelection}
        pagination={{
          current: 1,
          pageSize: 10,
          total: filteredSortedData.length,
          showSizeChanger: false,
        }}
        scroll={{ x: 1000 }}
      />
    </Card>
  );
};

export default CategoryManagement;
