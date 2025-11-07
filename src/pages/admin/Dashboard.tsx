import React from "react";
import { Row, Col, Card, Statistic, Typography, List, Avatar, Tag } from "antd";
import {
  DollarOutlined,
  ShoppingCartOutlined,
  TeamOutlined,
  RiseOutlined,
  FireOutlined,
} from "@ant-design/icons";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const { Title, Text } = Typography;

/** ===== MOCK DATA (UI only) ===== */
const kpis: {
  title: string;
  value: number;
  suffix?: string;
  icon: React.ReactNode;
  bg: string;
}[] = [
  {
    title: "Doanh thu",
    value: 125_500_000,
    suffix: " ₫",
    icon: <DollarOutlined />,
    bg: "linear-gradient(135deg,#34d399,#059669)", // xanh lục
  },
  {
    title: "Đơn hàng",
    value: 1234,
    icon: <ShoppingCartOutlined />,
    bg: "linear-gradient(135deg,#60a5fa,#2563eb)", // xanh dương
  },
  {
    title: "Lượng người mua",
    value: 856,
    icon: <TeamOutlined />,
    bg: "linear-gradient(135deg,#f472b6,#db2777)", // hồng
  },
];

const growthData = [
  { month: "T1", revenue: 45, buyers: 120 },
  { month: "T2", revenue: 52, buyers: 145 },
  { month: "T3", revenue: 61, buyers: 168 },
  { month: "T4", revenue: 58, buyers: 152 },
  { month: "T5", revenue: 72, buyers: 198 },
  { month: "T6", revenue: 85, buyers: 225 },
  { month: "T7", revenue: 92, buyers: 245 },
];

const topProducts = [
  { id: 1, name: "Serum Vitamin C", sold: 458, price: 450_000, emoji: "💧" },
  { id: 2, name: "Son MAC Ruby Woo", sold: 392, price: 550_000, emoji: "💄" },
  { id: 3, name: "Kem chống nắng SPF50", sold: 356, price: 320_000, emoji: "☀️" },
  { id: 4, name: "Nước hoa Chanel No.5", sold: 128, price: 2_500_000, emoji: "🌸" },
  { id: 5, name: "Mascara Maybelline", sold: 285, price: 180_000, emoji: "👁️" },
];

const Dashboard: React.FC = () => {
  return (
    <div className="p-6">
      <Title level={3} style={{ marginBottom: 24 }}>
        Bảng điều khiển
      </Title>

      {/* 3 ô vuông KPIs */}
      <Row gutter={[24, 24]}>
        {kpis.map((k) => (
          <Col xs={24} sm={12} lg={8} key={k.title}>
            <Card
              bordered={false}
              hoverable
              style={{
                background: k.bg,
                borderRadius: 20,
                color: "#fff",
                boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                height: 180, // ✅ to hơn
              }}
              bodyStyle={{ padding: 28 }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <Text style={{ color: "rgba(255,255,255,0.85)", fontSize: 16 }}>
                    {k.title}
                  </Text>
                  <div style={{ marginTop: 10 }}>
                    <Statistic
                      value={k.value}
                      valueStyle={{
                        color: "#fff",
                        fontWeight: 800,
                        fontSize: 28,
                        lineHeight: "32px",
                      }}
                      suffix={k.suffix}
                    />
                  </div>
                </div>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 14,
                    background: "rgba(255,255,255,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 32,
                    color: "#fff",
                  }}
                >
                  {k.icon}
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Dưới: Biểu đồ tăng trưởng + Sản phẩm bán nổi bật */}
      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        {/* Biểu đồ tăng trưởng */}
        <Col xs={24} lg={16}>
          <Card
            bordered={false}
            hoverable
            title={
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <RiseOutlined />
                <span>Mức độ tăng trưởng</span>
              </div>
            }
            style={{ borderRadius: 16, boxShadow: "0 8px 24px rgba(0,0,0,0.05)" }}
            bodyStyle={{ padding: 24 }}
          >
            <div style={{ width: "100%", height: 360 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={growthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip
                    contentStyle={{
                      background: "#fff",
                      border: "1px solid #eee",
                      borderRadius: 8,
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#8B5CF6"
                    strokeWidth={3}
                    name="Doanh thu (triệu)"
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="buyers"
                    stroke="#EC4899"
                    strokeWidth={3}
                    name="Người mua"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>

        {/* Sản phẩm bán nổi bật */}
        <Col xs={24} lg={8}>
          <Card
            bordered={false}
            hoverable
            title={
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <FireOutlined />
                <span>Sản phẩm bán nổi bật</span>
              </div>
            }
            style={{ borderRadius: 16, boxShadow: "0 8px 24px rgba(0,0,0,0.05)" }}
            bodyStyle={{ padding: 24 }}
          >
            <List
              itemLayout="horizontal"
              dataSource={topProducts}
              renderItem={(item, i) => (
                <List.Item
                  actions={[
                    <Text strong key="price">
                      {item.price.toLocaleString("vi-VN")} ₫
                    </Text>,
                  ]}
                >
                  <List.Item.Meta
                    avatar={
                      <Avatar
                        style={{
                          background:
                            i % 3 === 0
                              ? "linear-gradient(135deg,#fde68a,#f59e0b)"
                              : i % 3 === 1
                              ? "linear-gradient(135deg,#c084fc,#8b5cf6)"
                              : "linear-gradient(135deg,#fb7185,#db2777)",
                          color: "#fff",
                        }}
                      >
                        {item.emoji}
                      </Avatar>
                    }
                    title={<span style={{ fontWeight: 600 }}>{item.name}</span>}
                    description={
                      <Tag color="purple">Đã bán {item.sold}</Tag>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
