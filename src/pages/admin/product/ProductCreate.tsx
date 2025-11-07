import React, { useMemo, useState } from "react";
import { Card, Form, Input, InputNumber, Button, TreeSelect, Upload, Typography, Switch,  message } from "antd";
import type { TreeSelectProps } from "antd";
import { UploadOutlined, ArrowLeftOutlined, SaveOutlined, CloseOutlined, PictureOutlined, PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Title, Text } = Typography;

/* Utils */
const fileToBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(file);
  });

/* Form types */
type Variant = {
  sku?: string;
  color?: string;
  size?: string;
  price?: number;
  stock?: number;
};

type ProductFormValues = {
  name: string;
  description?: string;
  categoryId: string;
  price: number;
  stock: number;
  image?: string;
  isActive: boolean;
  isFeatured: boolean;
  variants?: Variant[];
};

const ProductCreate: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm<ProductFormValues>();
  const [preview, setPreview] = useState<string>();
  const [variants, setVariants] = useState<Variant[]>([]);

  const treeData: TreeSelectProps["treeData"] = useMemo(
    () => [
      { title: "Trang điểm", value: "cat-makeup", children: [{ title: "Son môi", value: "lip" }, { title: "Mascara", value: "mascara" }] },
      { title: "Dưỡng da", value: "cat-skincare", children: [{ title: "Kem dưỡng", value: "cream" }] },
      { title: "Cơ thể", value: "cat-body" },
    ],
    []
  );

  const addVariant = () => setVariants((v) => [...v, {}]);
  const removeVariant = (idx: number) => setVariants((v) => v.filter((_, i) => i !== idx));
  const setVariant = (idx: number, patch: Partial<Variant>) =>
    setVariants((v) => v.map((row, i) => (i === idx ? { ...row, ...patch } : row)));

const onSubmit = async (values: ProductFormValues) => {
  try {
    const payload: ProductFormValues = { ...values, variants };
    console.log("Create payload:", payload);
    message.success("Đã tạo sản phẩm (mock)!");
    navigate("/admin/products");
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Lỗi không xác định";
    console.error(err);
    message.error(`Không thể tạo sản phẩm. ${msg}`);
  }
};


  return (
    <div className="pc-page">
      <div className="pc-container">
        {/* Header pink */}
        <Card className="pc-header" bodyStyle={{ padding: 20 }}>
          <div className="pc-header-row">
            <Button className="pc-back" type="text" icon={<ArrowLeftOutlined style={{ color: "#fff", fontSize: 18 }} />} onClick={() => navigate("/admin/products")} />
            <div>
              <Title level={3} className="pc-title">Thêm sản phẩm</Title>
              <Text className="pc-subtitle">Nhập thông tin chi tiết cho sản phẩm mới</Text>
            </div>
          </div>
        </Card>

        <Card className="pc-card" bodyStyle={{ padding: 20 }}>
          <Form<ProductFormValues>
            form={form}
            layout="vertical"
            initialValues={{ isActive: true, isFeatured: false, price: 0, stock: 0 }}
            onFinish={onSubmit}
          >
            {/* ==== Thông tin cơ bản ==== */}
            <div className="pc-section">
              <h4 className="pc-section-title">📝 Thông tin cơ bản</h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <Form.Item
                  name="name"
                  label={<span className="pc-label">Tên sản phẩm <span className="pc-required">*</span></span>}
                  rules={[{ required: true, message: "Vui lòng nhập tên sản phẩm" }]}
                >
                  <Input className="pc-input" placeholder="VD: Son kem lì ..." />
                </Form.Item>

                <Form.Item
                  name="categoryId"
                  label={<span className="pc-label">Danh mục <span className="pc-required">*</span></span>}
                  rules={[{ required: true, message: "Vui lòng chọn danh mục" }]}
                >
                  <TreeSelect
                    className="pc-treeselect"
                    allowClear
                    showSearch
                    treeDefaultExpandAll
                    treeData={treeData}
                    placeholder="Chọn danh mục (VD: Trang điểm › Son môi)"
                  />
                </Form.Item>

                <Form.Item
                  name="description"
                  label={<span className="pc-label">Mô tả</span>}
                  style={{ gridColumn: "1 / -1" }}
                >
                  <Input.TextArea className="pc-input" rows={4} placeholder="Mô tả ngắn gọn về sản phẩm..." />
                </Form.Item>
              </div>
            </div>

            {/* ==== Ảnh đại diện ==== */}
            <div className="pc-section">
              <h4 className="pc-section-title">🖼️ Ảnh đại diện</h4>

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
                  <div className="pc-upload-drop">
                    <PictureOutlined className="pc-upload-icon" />
                    <span className="pc-upload-text">Nhấn để tải ảnh lên</span>
                    <span className="pc-upload-hint">Hỗ trợ JPG/PNG (≤ 5MB)</span>
                  </div>
                </Upload>
              ) : (
                <div className="pc-preview-wrap">
                  <div className="pc-preview-box">
                    <img className="pc-preview-img" src={preview} alt="preview" />
                    <Button
                      className="pc-preview-remove"
                      size="small"
                      shape="circle"
                      icon={<CloseOutlined />}
                      onClick={() => {
                        setPreview(undefined);
                        form.setFieldsValue({ image: undefined });
                      }}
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
                    <Button icon={<UploadOutlined />}>Thay đổi ảnh</Button>
                  </Upload>
                </div>
              )}

              <Form.Item name="image" hidden><Input type="hidden" /></Form.Item>
            </div>

            {/* ==== Giá & Tồn kho ==== */}
            <div className="pc-section">
              <h4 className="pc-section-title">💲 Giá & Tồn kho</h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <Form.Item
                  name="price"
                  label={<span className="pc-label">Giá niêm yết <span className="pc-required">*</span></span>}
                  rules={[{ required: true, message: "Vui lòng nhập giá" }]}
                >
                  <InputNumber className="pc-input" addonAfter="₫" min={0} style={{ width: "100%" }} />
                </Form.Item>

                <Form.Item
                  name="stock"
                  label={<span className="pc-label">Số lượng trong kho <span className="pc-required">*</span></span>}
                  rules={[{ required: true, message: "Vui lòng nhập tồn kho" }]}
                >
                  <InputNumber className="pc-input" min={0} style={{ width: "100%" }} />
                </Form.Item>
              </div>
            </div>

            {/* ==== Trạng thái hiển thị ==== */}
            <div className="pc-section">
              <h4 className="pc-section-title">🔌 Trạng thái</h4>
              <div className="pc-switch-item">
                <div>
                  <Text className="pc-switch-label">Kích hoạt bán</Text>
                  <Text className="pc-switch-desc">Cho phép hiển thị và bán sản phẩm trên website</Text>
                </div>
                <Form.Item name="isActive" valuePropName="checked" noStyle>
                  <Switch checkedChildren="Bật" unCheckedChildren="Tắt" />
                </Form.Item>
              </div>

              <div className="pc-switch-item">
                <div>
                  <Text className="pc-switch-label">Sản phẩm nổi bật</Text>
                  <Text className="pc-switch-desc">Hiển thị ở khu vực Sản phẩm nổi bật</Text>
                </div>
                <Form.Item name="isFeatured" valuePropName="checked" noStyle>
                  <Switch />
                </Form.Item>
              </div>
            </div>

            {/* ==== Variants (tuỳ chọn) ==== */}
            <div className="pc-section">
              <h4 className="pc-section-title">🧩 Phiên bản (tuỳ chọn)</h4>
              <Card className="pc-variants-card" bodyStyle={{ padding: 14 }}>
                {variants.map((row, idx) => (
                  <div className="pc-variant-row" key={idx}>
                    <div className="pc-variant-grid">
                      <Input
                        className="pc-input"
                        placeholder="SKU"
                        value={row.sku}
                        onChange={(e) => setVariant(idx, { sku: e.target.value })}
                      />
                      <Input
                        className="pc-input"
                        placeholder="Màu sắc"
                        value={row.color}
                        onChange={(e) => setVariant(idx, { color: e.target.value })}
                      />
                      <Input
                        className="pc-input"
                        placeholder="Kích cỡ"
                        value={row.size}
                        onChange={(e) => setVariant(idx, { size: e.target.value })}
                      />
                      <InputNumber
                        className="pc-input"
                        min={0}
                        placeholder="Giá"
                        value={row.price}
                        onChange={(v) => setVariant(idx, { price: Number(v) })}
                        style={{ width: "100%" }}
                      />
                      <div className="pc-variant-actions">
                        <InputNumber
                          className="pc-input"
                          min={0}
                          placeholder="Tồn"
                          value={row.stock}
                          onChange={(v) => setVariant(idx, { stock: Number(v) })}
                          style={{ width: 110 }}
                        />
                        <Button danger icon={<DeleteOutlined />} onClick={() => removeVariant(idx)}>
                          Xoá
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}

                <Button icon={<PlusOutlined />} className="pc-add-variant" onClick={addVariant} block>
                  Thêm phiên bản
                </Button>
              </Card>
            </div>

            {/* ==== Actions ==== */}
            <div className="pc-actions">
              <Button className="pc-btn-cancel" onClick={() => navigate("/admin/products")}>Hủy</Button>
              <Button className="pc-btn-primary" type="primary" icon={<SaveOutlined />} onClick={() => form.submit()}>
                Tạo mới
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default ProductCreate;
