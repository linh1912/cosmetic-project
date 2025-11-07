import React, { useMemo, useState } from "react";
import {
  Card, Table, Button, Typography, Space, Input, Tag, Row, Col, Select, message
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { useNavigate } from "react-router-dom";
import { SearchOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

type ID = string;
type Banner = {
  id: ID;
  imageUrl: string;
  pageName: string;
  linkUrl: string;
  productId: string;
  createdAt: string; // phục vụ sắp xếp/tìm kiếm
};

const onlyDate = (d?: string) => (d ? new Date(d).toLocaleDateString("vi-VN") : "—");
const toTime = (d: string) => new Date(d).getTime();

const BannerManagement: React.FC = () => {
  const navigate = useNavigate();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "oldest">("newest");

  // Mock FE-only
  const data: Banner[] = [
    {
      id: "BN001",
      imageUrl: "https://via.placeholder.com/640x240.png?text=Banner+Home",
      pageName: "Trang chủ",
      linkUrl: "https://example.com/landing",
      productId: "SP001",
      createdAt: "2025-10-20T08:20:00.000Z",
    },
    {
      id: "BN002",
      imageUrl: "https://via.placeholder.com/640x240.png?text=Banner+Skincare",
      pageName: "Chăm sóc da",
      linkUrl: "https://example.com/skincare",
      productId: "SP002",
      createdAt: "2025-10-21T10:00:00.000Z",
    },
  ];

  const filteredSorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    let arr = data.filter(b =>
      !q ||
      b.id.toLowerCase().includes(q) ||
      b.pageName.toLowerCase().includes(q) ||
      b.productId.toLowerCase().includes(q) ||
      b.linkUrl.toLowerCase().includes(q)
    );
    arr = arr.sort((a,b) => {
      const diff = toTime(b.createdAt) - toTime(a.createdAt);
      return sortBy === "newest" ? diff : -diff;
    });
    return arr;
  }, [data, query, sortBy]);

  const columns: ColumnsType<Banner> = [
    { title: "STT", width: 70, align: "center", render: (_,_r,i)=> i+1 },
    {
      title: "Hình ảnh",
      dataIndex: "imageUrl",
      width: 160,
      align: "center",
      render: (url: string) => (
        <div style={{
          width: 100, height: 56, borderRadius: 10, overflow: "hidden",
          border: "1px solid #eaeaea", background: "#f8f8f8", margin: "0 auto"
        }}>
          <img src={url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      )
    },
    { title: "Tên trang", dataIndex: "pageName", width: 200, ellipsis: true },
    {
      title: "Link web",
      dataIndex: "linkUrl",
      width: 240,
      ellipsis: true,
      render: (v: string) => <a href={v} target="_blank" rel="noreferrer">{v}</a>
    },
    {
      title: "ID sản phẩm",
      dataIndex: "productId",
      align: "center",
      width: 120,
      render: (v) => <Tag color="blue" style={{ borderRadius: 999 }}>{v}</Tag>
    },
    { title: "Ngày tạo", dataIndex: "createdAt", align: "center", width: 140, render: onlyDate },
    {
      title: "",
      align: "center",
      width: 190,
      fixed: "right",
      render: (_, r) => (
        <Space>
          <Button
            style={{ background: "#1677ff", color: "#fff", borderRadius: 8, paddingInline: 12 }}
            onClick={() => navigate(`/admin/banners/${r.id}/edit`)}
          >Sửa</Button>
          <Button
            danger
            style={{ background: "#ff4d4f", color: "#fff", borderRadius: 8, paddingInline: 12 }}
            onClick={() => message.success(`Đã xoá banner ${r.id}`)}
          >Xoá</Button>
        </Space>
      ),
    },
  ];

  const handleDeleteSelected = () => {
    if (!selectedRowKeys.length) return message.warning("Chưa chọn banner nào để xoá");
    message.success(`Đã xoá ${selectedRowKeys.length} banner`);
    setSelectedRowKeys([]);
  };

  return (
    <Card
      style={{ borderRadius: 16, boxShadow: "0 2px 10px rgba(0,0,0,0.06)", border: "1px solid #e0e0e0" }}
      headStyle={{ padding: "16px 20px", borderBottom: "1px solid #f2f3f5" }}
      bodyStyle={{ padding: 16 }}
      title={
        <div style={{ display:"flex", flexDirection:"column", gap: 2 }}>
          <Title level={4} style={{ margin: 0, fontWeight: 700, color: "#d02a82,",fontSize:27 }}>QUẢN LÝ BANNER</Title>
          <Text type="secondary" style={{  color: "#564e53ff",fontSize:18 }}>Tìm kiếm, sắp xếp theo thời gian; thêm/sửa/xoá banner.</Text>
        </div>
      }
      extra={
        <Space size={8} wrap>
          <Button type="primary" onClick={()=> navigate("/admin/banners/create")}
                  style={{ borderRadius: 8, background: "#1677ff", fontWeight: 600 }}>
            Thêm mới
          </Button>
          <Button
            onClick={handleDeleteSelected}
            style={{ borderRadius: 8, background: "#ff161a", color:"#fff", borderColor:"#ff161a", fontWeight:600 }}
          >
            Xoá đã chọn
          </Button>
        </Space>
      }
    >
      {/* Thanh công cụ: Tìm kiếm | Sắp xếp */}
      <Row gutter={[12,12]} style={{
        marginBottom:16, padding:12, border:"1px solid #e4e4e4",
        borderRadius:10, background:"#fafafa"
      }} align="middle">
        <Col xs={24} sm={14} md={14} lg={14}>
          <Input
            size="large"
            placeholder="Tìm theo id, tên trang, link, hoặc ID sản phẩm…"
            allowClear
            prefix={<SearchOutlined style={{ color: "#9aa4b2" }} />}
            value={query}
            onChange={(e)=> setQuery(e.target.value)}
            style={{ width:"100%", fontWeight:600, fontSize:16, borderRadius:8 }}
          />
        </Col>
        <Col xs={24} sm={10} md={10} lg={10}>
          <Select
            size="large"
            value={sortBy}
            onChange={setSortBy}
            options={[{ value:"newest", label:"Mới nhất" }, { value:"oldest", label:"Cũ nhất" }]}
            style={{ width:"100%", borderRadius:8 }}
          />
        </Col>
      </Row>

      <Table<Banner>
        rowKey="id"
        columns={columns}
        dataSource={filteredSorted}
        bordered
        style={{ border: "1.5px solid #bfbfbf" }}
        pagination={{ pageSize: 10 }}
        rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
        scroll={{ x: 1100 }}
      />
    </Card>
  );
};

export default BannerManagement;
