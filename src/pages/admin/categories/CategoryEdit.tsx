import React, { useMemo, useState } from "react";
import { Card, Form, Input, Button, TreeSelect, Upload, Typography, Switch } from "antd";
import { UploadOutlined, ArrowLeftOutlined, SaveOutlined, CloseOutlined, PictureOutlined } from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import "../../../../public/css/admin.css";

const { Title, Text } = Typography;

const fileToBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(file);
  });

const CategoryEdit: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [form] = Form.useForm();
  const [preview, setPreview] = useState<string | undefined>(undefined);

  const treeData = useMemo(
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
    console.log("Edit payload:", { id, ...values });
    navigate("/admin/categories");
  };

  return (
    <div className="ce-page">
      <div className="ce-container">
        {/* Header */}
        <Card className="ce-header" bodyStyle={{ padding: "20px 24px" }}>
          <div className="ce-header-row">
            <Button
              type="text"
              icon={<ArrowLeftOutlined style={{ fontSize: 18, color: "#fff" }} />}
              onClick={() => navigate("/admin/categories")}
              className="ce-back"
            />
            <div>
              <Title level={3} className="ce-title">🛠️ Sửa Danh Mục</Title>
              <Text className="ce-subtitle">Cập nhật thông tin danh mục hiện có</Text>
            </div>
          </div>
        </Card>

        {/* Form */}
        <Card className="ce-card" bodyStyle={{ padding: 28 }}>
          <Form
            form={form}
            layout="vertical"
            initialValues={{
              id,
              name: "",
              parentId: undefined,
              status: true,
            }}
            onFinish={submit}
          >
            <div className="ce-grid">
              {/* LEFT: info + status */}
              <div className="ce-left">
                <Title level={5} className="ce-block-title">📝 Thông tin cơ bản</Title>

                <Form.Item label={<span className="ce-label">Mã danh mục</span>}>
                  <Input
                    value={id}
                    readOnly
                    className="ce-readonly"
                  />
                </Form.Item>

                <Form.Item
                  name="name"
                  label={<span className="ce-label">Tên danh mục <span className="ce-required">*</span></span>}
                  rules={[{ required: true, message: "Vui lòng nhập tên danh mục" }]}
                >
                  <Input placeholder="VD: Son môi, Mascara, Kem dưỡng…" size="large" className="ce-input" />
                </Form.Item>

                <Form.Item
                  name="parentId"
                  label={<span className="ce-label">Danh mục cha</span>}
                >
                  <TreeSelect
                    allowClear
                    treeData={treeData}
                    placeholder="(Gốc) — để trống nếu là danh mục cấp cao nhất"
                    size="large"
                    className="ce-treeselect"
                    showSearch
                    treeDefaultExpandAll
                  />
                </Form.Item>

                <Form.Item
                  name="status"
                  label={<span className="ce-label">Trạng thái hiển thị</span>}
                  valuePropName="checked"
                  className="ce-status-formitem"
                >
                  <div className="ce-status">
                    <div>
                      <Text strong className="ce-status-title">Kích hoạt danh mục</Text>
                      <Text type="secondary" className="ce-status-desc">Hiển thị danh mục trên website</Text>
                    </div>
                    <Switch checkedChildren="Bật" unCheckedChildren="Tắt" />
                  </div>
                </Form.Item>
              </div>

              {/* RIGHT: image */}
              <div className="ce-right">
                <Title level={5} className="ce-block-title">🖼️ Ảnh danh mục</Title>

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
                    <div className="ce-upload-drop">
                      <PictureOutlined className="ce-upload-icon" />
                      <Text className="ce-upload-text">Nhấn để tải ảnh lên</Text>
                      <Text type="secondary" className="ce-upload-hint">Hỗ trợ: JPG, PNG (Tối đa 5MB)</Text>
                    </div>
                  </Upload>
                ) : (
                  <div className="ce-preview-wrap">
                    <div className="ce-preview-box">
                      <img src={preview} alt="preview" className="ce-preview-img" />
                      <Button
                        danger
                        shape="circle"
                        icon={<CloseOutlined />}
                        onClick={() => {
                          setPreview(undefined);
                          form.setFieldsValue({ image: undefined });
                        }}
                        className="ce-preview-remove"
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
                      <Button icon={<UploadOutlined />} size="large" block className="ce-btn-dashed">
                        Thay đổi ảnh
                      </Button>
                    </Upload>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="ce-actions">
              <Button onClick={() => navigate("/admin/categories")} size="large" className="ce-btn-cancel">
                Hủy bỏ
              </Button>
              <Button type="primary" icon={<SaveOutlined />} onClick={submit} size="large" className="ce-btn-primary">
                Lưu thay đổi
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default CategoryEdit;
