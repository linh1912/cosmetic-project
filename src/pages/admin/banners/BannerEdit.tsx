import React, { useEffect, useState } from "react";
import { Card, Form, Input, Button, Typography, message } from "antd";
import { ArrowLeftOutlined, SaveOutlined } from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import "../../../../public/css/admin.css";

const { Title, Text } = Typography;

type BannerPayload = {
  id: string;
  imageUrl: string;
  pageName: string;
  linkUrl: string;
  productId: string;
};

const BannerEdit: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [form] = Form.useForm<BannerPayload>();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Giả lập load dữ liệu từ API
  useEffect(() => {
    (async () => {
      setLoading(true);
      // mock data
      const mock: BannerPayload = {
        id: id ?? "BN001",
        imageUrl: "https://via.placeholder.com/640x240.png?text=Banner",
        pageName: "Trang chủ",
        linkUrl: "https://example.com",
        productId: "SP001",
      };
      form.setFieldsValue(mock);
      setLoading(false);
    })();
  }, [id, form]);

  const onSubmit = async () => {
    try {
      setSubmitting(true);
      const values = await form.validateFields();
      // TODO: gọi API cập nhật thực tế
      console.log("Update Banner:", values);
      message.success(`Đã cập nhật banner ${values.id}`);
      navigate("/admin/banners");
    } catch {
      message.error("Vui lòng kiểm tra dữ liệu bắt buộc.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-container">
        {/* HEADER */}
        <Card className="admin-header" bodyStyle={{ padding: "18px 22px" }}>
          <div className="admin-header-row">
            <Button
              className="admin-back"
              type="text"
              icon={<ArrowLeftOutlined style={{ color: "#fff", fontSize: 18 }} />}
              onClick={() => navigate("/admin/banners")}
            />
            <div>
              <Title level={3} className="admin-title">🖼️ Cập nhật Banner</Title>
              <Text className="admin-subtitle">Sửa thông tin hiển thị của banner</Text>
            </div>
          </div>
        </Card>

        {/* BODY */}
        <Card loading={loading} className="admin-card" bodyStyle={{ padding: 24 }}>
          <Form<BannerPayload> form={form} layout="vertical">
            <Form.Item name="id" label="ID" rules={[{ required: true, message: "Nhập ID banner" }]}>
              <Input placeholder="BN001" />
            </Form.Item>

            <Form.Item
              name="imageUrl"
              label="Hình ảnh (URL)"
              rules={[
                { required: true, message: "Nhập URL hình ảnh" },
                { type: "url", message: "URL không hợp lệ" },
              ]}
            >
              <Input placeholder="https://..." />
            </Form.Item>

            <Form.Item
              name="pageName"
              label="Tên trang hiển thị"
              rules={[{ required: true, message: "Nhập tên trang hiển thị" }]}
            >
              <Input placeholder="Trang chủ / Sản phẩm / ..." />
            </Form.Item>

            <Form.Item
              name="linkUrl"
              label="Liên kết web"
              rules={[
                { required: true, message: "Nhập liên kết web" },
                { type: "url", message: "URL không hợp lệ" },
              ]}
            >
              <Input placeholder="https://..." />
            </Form.Item>

            <Form.Item
              name="productId"
              label="ID sản phẩm liên kết"
              rules={[{ required: true, message: "Nhập ID sản phẩm liên kết" }]}
            >
              <Input placeholder="VD: SP001" />
            </Form.Item>

            <div className="admin-actions">
              <Button className="admin-btn-cancel" onClick={() => navigate("/admin/banners")}>
                Hủy
              </Button>
              <Button
                type="primary"
                className="admin-btn-primary"
                icon={<SaveOutlined />}
                onClick={onSubmit}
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

export default BannerEdit;
