import React, { useEffect, useMemo, useState } from "react";
import {
  Card, Form, Input, Button, Switch, Typography, Select, Upload,
  Row, Col, Table, Tag, message
} from "antd";
import { ArrowLeftOutlined, SaveOutlined, UploadOutlined } from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import type { ColumnsType } from "antd/es/table";
import "../../../../public/css/admin.css";

const { Title, Text } = Typography;

interface CustomerEditValues {
  id?: string;
  fullName: string;
  email: string;
  phone: string;
  gender: "Nam" | "Nữ";
  status: boolean;
  avatar?: string;
}

interface OrderRow {
  id: string;
  code: string;
  date: string;
  total: number;
  status: "Đã thanh toán" | "Đang giao" | "Đã hủy";
}

const currency = (n: number) => n.toLocaleString("vi-VN") + " ₫";

const CustomerEdit: React.FC = () => {
  const [form] = Form.useForm<CustomerEditValues>();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [avatar, setAvatar] = useState<string>("");

  useEffect(() => {
    const mock: CustomerEditValues = {
      id,
      fullName: "Nguyễn Thị Lan",
      email: "lan.nguyen@example.com",
      phone: "0987654321",
      gender: "Nữ",
      status: true,
      avatar: "",
    };
    form.setFieldsValue(mock);
    setAvatar(mock.avatar || "");
  }, [form, id]);

  const orders: OrderRow[] = useMemo(
    () => [
      { id: "1", code: "DH001", date: "2025-10-18", total: 820000, status: "Đã thanh toán" },
      { id: "2", code: "DH002", date: "2025-10-12", total: 340000, status: "Đang giao" },
    ],
    []
  );

  const columns: ColumnsType<OrderRow> = [
    { title: "Mã đơn", dataIndex: "code", align: "center" },
    { title: "Ngày đặt", dataIndex: "date", align: "center" },
    {
      title: "Tổng tiền",
      dataIndex: "total",
      align: "right",
      render: currency,
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      align: "center",
      render: (s) => (
        <Tag color={s === "Đã thanh toán" ? "green" : s === "Đang giao" ? "blue" : "red"}>{s}</Tag>
      ),
    },
  ];

  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result as string);
      r.onerror = reject;
      r.readAsDataURL(file);
    });

  const onSubmit = async (values: CustomerEditValues): Promise<void> => {
    console.log("Edited customer:", values);
    message.success("Cập nhật khách hàng thành công!");
    navigate("/admin/customers");
  };

  return (
    <div className="admin-page">
      <div className="admin-container">
        {/* Header gradient */}
        <Card className="admin-header" bodyStyle={{ padding: "22px 26px" }}>
          <div className="admin-header-row">
            <Button
              className="admin-back"
              type="text"
              icon={<ArrowLeftOutlined style={{ fontSize: 18, color: "#fff" }} />}
              onClick={() => navigate("/admin/customers")}
            />
            <div>
              <Title level={3} className="admin-title">✏️ Sửa Khách Hàng</Title>
              <Text className="admin-subtitle">
                Cập nhật thông tin và xem đơn hàng gần đây của khách
              </Text>
            </div>
          </div>
        </Card>

        {/* Form */}
        <Card className="admin-card" bodyStyle={{ padding: "40px 48px", marginTop: 20 }}>
          <Form<CustomerEditValues> form={form} layout="vertical" onFinish={onSubmit}>
            <Row gutter={24}>
              <Col xs={24} md={8}>
                <Card size="small" title="Ảnh đại diện">
                  <Upload
                    accept="image/*"
                    showUploadList={false}
                    beforeUpload={async (file) => {
                      const b64 = await fileToBase64(file);
                      setAvatar(b64);
                      form.setFieldsValue({ avatar: b64 });
                      return false;
                    }}
                  >
                    <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
                  </Upload>
                  {avatar && (
                    <img
                      src={avatar}
                      alt="avatar"
                      style={{
                        marginTop: 12,
                        width: "100%",
                        height: 200,
                        objectFit: "cover",
                        borderRadius: 12,
                      }}
                    />
                  )}
                  <Form.Item name="avatar" hidden>
                    <Input />
                  </Form.Item>
                </Card>
              </Col>

              <Col xs={24} md={16}>
                <Card size="small" title="Thông tin khách hàng">
                  <Row gutter={12}>
                    <Col span={12}>
                      <Form.Item name="fullName" label="Họ và tên" rules={[{ required: true }]}>
                        <Input size="large" />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item name="gender" label="Giới tính" rules={[{ required: true }]}>
                        <Select size="large" placeholder="Chọn giới tính">
                          <Select.Option value="Nam">Nam</Select.Option>
                          <Select.Option value="Nữ">Nữ</Select.Option>
                        </Select>
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item name="email" label="Email" rules={[{ type: "email", required: true }]}>
                        <Input size="large" />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item name="phone" label="Số điện thoại" rules={[{ required: true }]}>
                        <Input size="large" />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Form.Item name="status" label="Trạng thái" valuePropName="checked">
                    <Switch checkedChildren="Hoạt động" unCheckedChildren="Ngừng" />
                  </Form.Item>
                </Card>
              </Col>
            </Row>

            <Card size="small" title="Đơn hàng gần đây" style={{ marginTop: 20 }}>
              <Table columns={columns} dataSource={orders} pagination={{ pageSize: 5 }} rowKey="id" />
            </Card>

            <div className="admin-actions">
              <Button className="admin-btn-cancel" onClick={() => navigate("/admin/customers")}>
                Hủy
              </Button>
              <Button
                type="primary"
                icon={<SaveOutlined />}
                htmlType="submit"
                className="admin-btn-primary"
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

export default CustomerEdit;
