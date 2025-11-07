import React, { useMemo, useState } from "react";
import { Card, Form, Input, Button, TreeSelect, Upload, Typography, Switch } from "antd";
import type { TreeSelectProps } from "antd";
import { UploadOutlined, ArrowLeftOutlined, SaveOutlined, CloseOutlined, PictureOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import "./../../../../public/css/admin.css";

const { Title, Text } = Typography;

const fileToBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(file);
  });

const CategoryCreate: React.FC = () => {
  const navigate = useNavigate();

  const [form] = Form.useForm<{
    name: string;
    parentId?: string;
    status: boolean;
    image?: string;
  }>();

  const [preview, setPreview] = useState<string | undefined>(undefined);

  const treeData: TreeSelectProps["treeData"] = useMemo(
    () => [
      { title: "Trang điểm", value: "root-makeup", children: [{ title: "Son môi", value: "lip" }] },
      { title: "Dưỡng da", value: "root-skincare" },
      { title: "Chăm sóc cơ thể", value: "root-body" },
      { title: "Chăm sóc cá nhân", value: "root-personal" },
    ],
    []
  );

  const submit = async () => {
    const values = await form.validateFields();
    console.log("Create payload:", values);
    navigate("/admin/categories");
  };

  return (
    <div className="cc-page">
      <div className="cc-container">
        {/* Header */}
        <Card className="cc-header" bodyStyle={{ padding: "20px 24px" }}>
          <div className="cc-header-row">
            <Button
              type="text"
              icon={<ArrowLeftOutlined style={{ fontSize: 18, color: "#fff" }} />}
              onClick={() => navigate("/admin/categories")}
              className="cc-back"
            />
            <div>
              <Title level={3} className="cc-title">✨ Thêm Danh Mục Mới</Title>
              <Text className="cc-subtitle">Tạo danh mục mới để phân loại sản phẩm của bạn</Text>
            </div>
          </div>
        </Card>

        {/* Form */}
        <Card className="cc-card" bodyStyle={{ padding: 28 }}>
          <Form
            form={form}
            layout="vertical"
            initialValues={{ parentId: undefined, status: true }}
            onFinish={submit}
          >
            <div className="cc-grid">
              {/* LEFT: Basic info + Status */}
              <div className="cc-left">
                <Title level={5} className="cc-block-title">📝 Thông tin cơ bản</Title>

                <Form.Item
                  name="name"
                  label={<span className="cc-label">Tên danh mục <span className="cc-required">*</span></span>}
                  rules={[{ required: true, message: "Vui lòng nhập tên danh mục" }]}
                >
                  <Input
                    placeholder="VD: Son môi, Mascara, Kem dưỡng..."
                    size="large"
                    className="cc-input"
                  />
                </Form.Item>

                <Form.Item
                  name="parentId"
                  label={<span className="cc-label">Danh mục cha</span>}
                >
                  <TreeSelect
                    allowClear
                    treeData={treeData}
                    placeholder="(Gốc) — Để trống nếu là danh mục cấp cao nhất"
                    size="large"
                    className="cc-treeselect"
                    showSearch
                    treeDefaultExpandAll
                  />
                </Form.Item>

                {/* Status moved to LEFT column */}
                <Form.Item
                  name="status"
                  label={<span className="cc-label">Trạng thái hiển thị</span>}
                  valuePropName="checked"
                  className="cc-status-formitem"
                >
                  <div className="cc-status">
                    <div>
                      <Text strong className="cc-status-title">Kích hoạt danh mục</Text>
                      <Text type="secondary" className="cc-status-desc">
                        Cho phép hiển thị danh mục trên website
                      </Text>
                    </div>
                    {/* Switch được bind với Form qua valuePropName="checked" */}
                    <Switch checkedChildren="Bật" unCheckedChildren="Tắt" />
                  </div>
                </Form.Item>
              </div>

              {/* RIGHT: Image */}
              <div className="cc-right">
                <Title level={5} className="cc-block-title">🖼️ Ảnh đại diện</Title>

                {!preview ? (
                  <Upload
                    accept="image/*"
                    showUploadList={false}
                    beforeUpload={async (file) => {
                      const b64 = await fileToBase64(file);
                      setPreview(b64);
                      form.setFieldsValue({ image: b64 });
                      return false;
                    }}
                  >
                    <div className="cc-upload-drop">
                      <PictureOutlined className="cc-upload-icon" />
                      <Text className="cc-upload-text">Nhấn để tải ảnh lên</Text>
                      <Text type="secondary" className="cc-upload-hint">
                        Hỗ trợ: JPG, PNG (Tối đa 5MB)
                      </Text>
                    </div>
                  </Upload>
                ) : (
                  <div className="cc-preview-wrap">
                    <div className="cc-preview-box">
                      <img src={preview} alt="preview" className="cc-preview-img" />
                      <Button
                        danger
                        shape="circle"
                        icon={<CloseOutlined />}
                        onClick={() => {
                          setPreview(undefined);
                          form.setFieldsValue({ image: undefined });
                        }}
                        className="cc-preview-remove"
                      />
                    </div>
                    <Upload
                      accept="image/*"
                      showUploadList={false}
                      beforeUpload={async (file) => {
                        const b64 = await fileToBase64(file);
                        setPreview(b64);
                        form.setFieldsValue({ image: b64 });
                        return false;
                      }}
                    >
                      <Button icon={<UploadOutlined />} size="large" block className="cc-btn-dashed">
                        Thay đổi ảnh
                      </Button>
                    </Upload>
                  </div>
                )}

                <Form.Item name="image" hidden>
                  <Input type="hidden" />
                </Form.Item>
              </div>
            </div>

            {/* Actions */}
            <div className="cc-actions">
              <Button onClick={() => navigate("/admin/categories")} size="large" className="cc-btn-cancel">
                Hủy bỏ
              </Button>
              <Button type="primary" icon={<SaveOutlined />} onClick={submit} size="large" className="cc-btn-primary">
                Tạo mới
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default CategoryCreate;
