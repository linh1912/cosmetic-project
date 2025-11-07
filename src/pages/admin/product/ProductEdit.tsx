import React, { useEffect, useMemo, useState } from "react";
import { Card, Form, Input, InputNumber, Upload, Button, Switch, Typography,TreeSelect, } from "antd";
import {
  ArrowLeftOutlined, SaveOutlined, PlusOutlined, DeleteOutlined,
  PictureOutlined, CloseOutlined, AppstoreOutlined, TagsOutlined,
  DollarOutlined, InboxOutlined
} from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import "../../../../public/css/admin.css";

const { Title, Text } = Typography;

type Cat = { id: string; name: string; parentId?: string | null };

const categories: Cat[] = [
  { id: "c1", name: "Trang điểm", parentId: null },
  { id: "c11", name: "Trang điểm mặt", parentId: "c1" },
  { id: "c12", name: "Trang điểm môi", parentId: "c1" },
  { id: "c111", name: "Kem nền", parentId: "c11" },
  { id: "c121", name: "Son kem", parentId: "c12" },
];

const fileToBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(file);
  });

const ProductEdit: React.FC = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [preview, setPreview] = useState<string>();

  const treeData = useMemo(
    () =>
      categories.map((c) => ({
        id: c.id,
        pId: c.parentId ?? undefined,
        value: c.id,
        title: c.name,
      })),
    []
  );

  // MOCK: nạp giá trị ban đầu
  useEffect(() => {
    const mock = {
      id,
      productName: "Son kem Y",
      description: "Mịn môi, lâu trôi.",
      price: 290000,
      stockQuantity: 50,
      categoryId: "c121",
      isActive: true,
      sellerStatus: true,
      thumbnail: "",
      variants: [
        { title: "#01 Đỏ cam", priceDelta: 0, sku: "SKU-RED01", stock: 20 },
        { title: "#02 Hồng đất", priceDelta: 10000, sku: "SKU-PINK02", stock: 30 },
      ],
    };
    form.setFieldsValue(mock);
    setPreview(mock.thumbnail || "");
  }, [form, id]);

  const submit = async () => {
    const values = await form.validateFields();
    console.log("Edit:", { id, ...values });
    navigate("/admin/products");
  };

  return (
    <div className="pc-page">
      <div className="pc-container">
        {/* Header */}
        <Card className="pc-header" bodyStyle={{ padding: "20px 24px" }}>
          <div className="pc-header-row">
            <Button
              type="text"
              icon={<ArrowLeftOutlined style={{ fontSize: 18, color: "#fff" }} />}
              onClick={() => navigate("/admin/products")}
              className="pc-back"
            />
            <div>
              <Title level={3} className="pc-title">✏️ SỬA SẢN PHẨM</Title>
              <Text className="pc-subtitle">Chỉnh sửa thông tin sản phẩm</Text>
            </div>
          </div>
        </Card>

        {/* Form */}
        <Card className="pc-card" bodyStyle={{ padding: 28 }}>
          <Form
            form={form}
            layout="vertical"
            initialValues={{ id, isActive: true, sellerStatus: true, variants: [] }}
            onFinish={submit}
          >
            {/* Mã sản phẩm */}
            <div className="pc-section">
              <Title level={5} className="pc-section-title">
                <AppstoreOutlined /> Thông tin cơ bản
              </Title>

              <Form.Item label={<span className="pc-label">Mã sản phẩm</span>}>
                <Input value={id} readOnly className="pc-id-field" size="large" />
              </Form.Item>

              <Form.Item
                name="productName"
                label={<span className="pc-label">Tên sản phẩm <span className="pc-required">*</span></span>}
                rules={[{ required: true, message: "Nhập tên sản phẩm" }]}
              >
                <Input size="large" className="pc-input" />
              </Form.Item>

              <Form.Item name="description" label={<span className="pc-label">Mô tả</span>}>
                <Input.TextArea
                  rows={4}
                  placeholder="Nhập mô tả chi tiết về sản phẩm..."
                  className="pc-input"
                />
              </Form.Item>

              <Form.Item
                name="categoryId"
                label={<span className="pc-label">Danh mục <span className="pc-required">*</span></span>}
                rules={[{ required: true, message: "Chọn danh mục" }]}
              >
                <TreeSelect
                  allowClear
                  showSearch
                  style={{ width: "100%" }}
                  placeholder="Chọn danh mục"
                  treeData={treeData}
                  treeDataSimpleMode={{ id: "id", pId: "pId", rootPId: undefined }}
                  treeDefaultExpandAll
                  treeNodeFilterProp="title"
                  size="large"
                  className="pc-treeselect"
                />
              </Form.Item>
            </div>

            {/* Giá & Kho */}
            <div className="pc-section">
              <Title level={5} className="pc-section-title">
                <DollarOutlined /> Giá & Tồn kho
              </Title>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <Form.Item
                  name="price"
                  label={<span className="pc-label">Giá niêm yết</span>}
                >
                  <InputNumber
                    style={{ width: "100%" }}
                    size="large"
                    min={0}
                    formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    className="pc-input"
                  />
                </Form.Item>

                <Form.Item
                  name="stockQuantity"
                  label={<span className="pc-label">Số lượng trong kho</span>}
                >
                  <InputNumber
                    style={{ width: "100%" }}
                    size="large"
                    min={0}
                    className="pc-input"
                  />
                </Form.Item>
              </div>
            </div>

            {/* Ảnh */}
            <div className="pc-section">
              <Title level={5} className="pc-section-title">
                🖼️ Ảnh sản phẩm
              </Title>

              {!preview ? (
                <Upload
                  accept="image/*"
                  showUploadList={false}
                  beforeUpload={async (file) => {
                    const b64 = await fileToBase64(file);
                    setPreview(b64);
                    form.setFieldsValue({ thumbnail: b64 });
                    return false;
                  }}
                >
                  <div className="pc-upload-drop">
                    <PictureOutlined className="pc-upload-icon" />
                    <Text className="pc-upload-text">Nhấn để tải ảnh lên</Text>
                    <Text type="secondary" className="pc-upload-hint">
                      Hỗ trợ: JPG, PNG (Tối đa 5MB)
                    </Text>
                  </div>
                </Upload>
              ) : (
                <div className="pc-preview-wrap">
                  <div className="pc-preview-box">
                    <img src={preview} alt="preview" className="pc-preview-img" />
                    <Button
                      danger
                      shape="circle"
                      icon={<CloseOutlined />}
                      onClick={() => {
                        setPreview(undefined);
                        form.setFieldsValue({ thumbnail: undefined });
                      }}
                      className="pc-preview-remove"
                    />
                  </div>
                  <Upload
                    accept="image/*"
                    showUploadList={false}
                    beforeUpload={async (file) => {
                      const b64 = await fileToBase64(file);
                      setPreview(b64);
                      form.setFieldsValue({ thumbnail: b64 });
                      return false;
                    }}
                  >
                    <Button size="large" block className="pc-btn-dashed">
                      Thay đổi ảnh
                    </Button>
                  </Upload>
                </div>
              )}
              <Form.Item name="thumbnail" hidden><Input /></Form.Item>
            </div>

            {/* Biến thể */}
            <Card size="small" className="pc-variants-card" title={
              <span className="pc-variants-title"><TagsOutlined /> Biến thể (màu, dung tích, v.v.)</span>
            }>
              <Form.List name="variants">
                {(fields, { add, remove }) => (
                  <>
                    {fields.length === 0 && (
                      <Button
                        type="dashed"
                        icon={<PlusOutlined />}
                        onClick={() => add()}
                        block
                        size="large"
                        className="pc-add-variant"
                      >
                        Thêm biến thể
                      </Button>
                    )}

                    {fields.map(({ key, name, ...rest }) => (
                      <div key={key} className="pc-variant-row">
                        <div className="pc-variant-grid">
                          <Form.Item
                            {...rest}
                            name={[name, "title"]}
                            label="Tên biến thể"
                            rules={[{ required: true, message: "Nhập tên biến thể" }]}
                          >
                            <Input placeholder="VD: #01 Đỏ cam / 15ml" />
                          </Form.Item>

                          <Form.Item
                            {...rest}
                            name={[name, "priceDelta"]}
                            label="Chênh lệch giá"
                          >
                            <InputNumber
                              style={{ width: "100%" }}
                              formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                            />
                          </Form.Item>

                          <Form.Item {...rest} name={[name, "sku"]} label="SKU">
                            <Input placeholder="VD: SKU-RED01" />
                          </Form.Item>

                          <Form.Item {...rest} name={[name, "stock"]} label="Tồn kho">
                            <InputNumber style={{ width: "100%" }} min={0} />
                          </Form.Item>

                          <div className="pc-variant-actions">
                            <Button onClick={() => add({}, name + 1)} icon={<PlusOutlined />}>
                              Thêm
                            </Button>
                            <Button danger onClick={() => remove(name)} icon={<DeleteOutlined />}>
                              Xóa
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </Form.List>
            </Card>

            {/* Trạng thái */}
            <div className="pc-section" style={{ marginTop: 24 }}>
              <Title level={5} className="pc-section-title">
                <InboxOutlined /> Trạng thái
              </Title>

              <Form.Item name="isActive" valuePropName="checked" style={{ marginBottom: 0 }}>
                <div className="pc-switch-item">
                  <div>
                    <Text className="pc-switch-label">Trạng thái bán hàng</Text>
                    <Text type="secondary" className="pc-switch-desc">
                      Cho phép hiển thị và bán sản phẩm trên website
                    </Text>
                  </div>
                  <Switch checkedChildren="Đang bán" unCheckedChildren="Ngừng" />
                </div>
              </Form.Item>

              <Form.Item name="sellerStatus" valuePropName="checked" style={{ marginBottom: 0 }}>
                <div className="pc-switch-item">
                  <div>
                    <Text className="pc-switch-label">Trạng thái duyệt</Text>
                    <Text type="secondary" className="pc-switch-desc">
                      Sản phẩm đã được kiểm duyệt và phê duyệt
                    </Text>
                  </div>
                  <Switch checkedChildren="Đã duyệt" unCheckedChildren="Chưa duyệt" />
                </div>
              </Form.Item>
            </div>

            {/* Actions */}
            <div className="pc-actions">
              <Button onClick={() => navigate("/admin/products")} size="large" className="pc-btn-cancel">
                Hủy bỏ
              </Button>
              <Button
                type="primary"
                icon={<SaveOutlined />}
                htmlType="submit"
                size="large"
                className="pc-btn-primary"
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

export default ProductEdit;