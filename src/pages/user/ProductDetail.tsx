import React, { useState } from "react";
import { Typography, Divider, Rate, Radio, Space, Button } from "antd";
import { useParams, Link } from "react-router-dom";
import { HeartFilled } from "@ant-design/icons";

import ReviewSection from "../../pages/components/product/ReviewSection";
// import ProductAbout from "../../pages/components/product/ProductAbout";
import ProductGrid from "../../pages/components/product/ProductGrid";
import { type Product as CardProduct } from "../../pages/components/product/ProductCard";
import { queryById, type Product } from "../../data/mockCatalog";

import "../../styles/Detail.css";

const { Title } = Typography;
const VND = (n: number) => n.toLocaleString("vi-VN") + "đ";

type VariantConfig = {
  id: string;
  color: string;
  colorCode: string;
  volume: string;
  image: string;
};

const defaultVariants: VariantConfig[] = [
  {
    id: "pink-4g",
    color: "01 Pink Coral",
    colorCode: "#f8b3b3",
    volume: "4g",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "peach-8g",
    color: "02 Peach Beige",
    colorCode: "#ffd3a3",
    volume: "8g",
    image:
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "honey-12g",
    color: "03 Honey Brown",
    colorCode: "#b88b5e",
    volume: "12g",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "rose-12g",
    color: "04 Rose Mauve",
    colorCode: "#b57ea6",
    volume: "12g",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
  },
];

const variantByProduct: Record<string, VariantConfig[]> = {
  default: defaultVariants,
};

const ProductDetail: React.FC = () => {
  const params = useParams<{ id?: string }>();
  const id = params.id ?? "default";
  const product: Product = queryById(id);

  const variants: VariantConfig[] =
    variantByProduct[product.id] ?? variantByProduct.default;

  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    variants[0]?.id
  );
  const currentVariant: VariantConfig =
    variants.find((v) => v.id === selectedVariantId) ?? variants[0];

  const [selectedColor, setSelectedColor] = useState<string>(currentVariant.color);
  const [selectedVolume, setSelectedVolume] = useState<string>(
    currentVariant.volume
  );
  const [qty, setQty] = useState(1);

  const applyVariant = (variant: VariantConfig) => {
    setSelectedVariantId(variant.id);
    setSelectedColor(variant.color);
    setSelectedVolume(variant.volume);
  };

  const handleColorChange = (color: string) => {
    const byColorAndVolume =
      variants.find((v) => v.color === color && v.volume === selectedVolume) ??
      variants.find((v) => v.color === color) ??
      variants[0];
    applyVariant(byColorAndVolume);
  };

  const handleVolumeChange = (volume: string) => {
    const byColorAndVolume =
      variants.find((v) => v.color === selectedColor && v.volume === volume) ??
      variants.find((v) => v.volume === volume) ??
      variants[0];
    applyVariant(byColorAndVolume);
  };

  const decQty = () => setQty((q) => (q > 1 ? q - 1 : 1));
  const incQty = () => setQty((q) => q + 1);

  const uniqueColors = Array.from(new Set(variants.map((v) => v.color)));
  const uniqueVolumes = Array.from(new Set(variants.map((v) => v.volume)));

  const related: CardProduct[] = [
    {
      id: `${product.id}-rel-1`,
      name: "Son Dưỡng Môi Lani Beauty",
      image:
        "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80",
      price: 189000,
      compareAt: 219000,
      discountPercent: 14,
      rating: 4.7,
      ratingCount: 120,
    },
    {
      id: `${product.id}-rel-2`,
      name: "Kem Chống Nắng Daily UV",
      image:
        "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80",
      price: 259000,
      compareAt: 299000,
      discountPercent: 13,
      rating: 4.6,
      ratingCount: 98,
    },
    {
      id: `${product.id}-rel-3`,
      name: "Serum Cấp Ẩm Hyaluronic",
      image:
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
      price: 329000,
      compareAt: 379000,
      discountPercent: 13,
      rating: 4.8,
      ratingCount: 210,
    },
    {
      id: `${product.id}-rel-4`,
      name: "Toner Dịu Nhẹ Không Cồn",
      image:
        "https://images.unsplash.com/photo-1571875257727-256c39da42af?auto=format&fit=crop&w=600&q=80",
      price: 249000,
      compareAt: 289000,
      discountPercent: 14,
      rating: 4.5,
      ratingCount: 87,
    },
  ];

  return (
    <div className="pd-wrap">
      {/* ====== TOP: ẢNH + INFO ====== */}
      <div className="pd-main">
        {/* GALLERY */}
        <div className="pd-gallery">
          <div className="pd-thumbs">
            {variants.map((variant) => (
              <button
                key={variant.id}
                type="button"
                className={`pd-thumb ${
                  variant.id === currentVariant.id ? "is-active" : ""
                }`}
                onClick={() => applyVariant(variant)}
              >
                <img src={variant.image} alt={variant.color} />
              </button>
            ))}
          </div>

          <div className="pd-image-box">
            <img
              className="pd-main-img"
              src={currentVariant.image}
              alt={product.name}
            />
            {typeof product.discountPercent === "number" && (
              <div className="pd-badge">-{product.discountPercent}%</div>
            )}
          </div>
        </div>

        {/* INFO */}
        <div className="pd-info">
          <div className="pd-breadcrumb">
            <Link to="/user">Trang chủ</Link> &nbsp;&gt;&nbsp;
            <span>Sản phẩm</span>
          </div>

          <Title level={2} className="pd-name">
            {product.name}
          </Title>

          <div className="pd-rating">
            <Rate allowHalf disabled value={product.rating ?? 0} />
            <span className="pd-rating-count">({product.ratingCount ?? 0})</span>
            <span className="pd-like-count">
              <HeartFilled className="heart-icon" /> 12
            </span>
            <span className="pd-origin">Xuất xứ: Hàn Quốc</span>
            <span className="pd-sku">SKU: {product.id.slice(0, 8)}</span>
          </div>

          <div className="pd-price-block">
            <span className="pd-price">{VND(product.price)}</span>
            {product.compareAt && (
              <span className="pd-compare">{VND(product.compareAt)}</span>
            )}
            {typeof product.discountPercent === "number" && (
              <span className="pd-tag-discount">-{product.discountPercent}%</span>
            )}
          </div>

          {/* VARIANTS */}
          <div className="pd-variants">
            <div className="pd-variant-row">
              <div className="pd-variant-label">Màu sắc:</div>
              <div className="pd-color-options">
                {uniqueColors.map((c) => {
                  const variant = variants.find((v) => v.color === c);
                  return (
                    <button
                      key={c}
                      type="button"
                      className={`pd-color-dot ${
                        selectedColor === c ? "active" : ""
                      }`}
                      style={{ background: variant?.colorCode }}
                      onClick={() => handleColorChange(c)}
                      title={c}
                    />
                  );
                })}
              </div>
            </div>

            <div className="pd-variant-row">
              <div className="pd-variant-label">Dung tích:</div>
              <Radio.Group
                value={selectedVolume}
                onChange={(e) => handleVolumeChange(e.target.value)}
                className="pd-variant-options"
              >
                <Space wrap>
                  {uniqueVolumes.map((vol) => (
                    <Radio.Button key={vol} value={vol}>
                      {vol}
                    </Radio.Button>
                  ))}
                </Space>
              </Radio.Group>
            </div>
          </div>

          {/* QTY + BUTTONS */}
          <div className="pd-actions">
            <div className="pd-qty">
              <button type="button" onClick={decQty}>
                –
              </button>
              <span>{qty}</span>
              <button type="button" onClick={incQty}>
                +
              </button>
            </div>

            <Button className="pd-btn-cart" size="large">
              Thêm vào giỏ hàng
            </Button>
            <Button className="pd-btn-buy" size="large" type="primary">
              Mua Ngay
            </Button>
          </div>
        </div>
      </div>

      {/* ====== GIỚI THIỆU ====== */}
      <section className="pd-description">
        <div className="pd-description-inner">
          <h3 className="pd-description-heading">Giới thiệu</h3>

          <div className="pd-description-body">
            <p className="pd-desc-line">
              <span className="pd-desc-label">Công dụng chính:</span> Cà Phê Làm
              Sạch Tế Bào Chết Cơ Thể Cocoon với chiết xuất hạt cà phê nguyên
              chất tại Đắk Lắk cho hiệu quả làm sạch vượt trội da chết, đồng thời
              cải thiện da xỉn màu, mang lại vẻ sáng mịn cho làn da.
            </p>
            <p className="pd-desc-line">
              <span className="pd-desc-label">Thành phần chính:</span> Hạt cà
              phê, bơ ca cao
            </p>
            <p className="pd-desc-line">
              <span className="pd-desc-label">Hiệu quả sử dụng:</span> Làm da
              body mềm mại, rạng rỡ sau 4 tuần sử dụng đều đặn
            </p>
          </div>
        </div>

        <button type="button" className="pd-show-more">
          XEM THÊM NỘI DUNG
        </button>
      </section>

      <div className="pd-separator" />

      <Divider />
      <ReviewSection productId={product.id} />

      <section className="rp-wrap">
        <Title level={3} className="rp-title">
          Sản phẩm liên quan
        </Title>
        <ProductGrid products={related} />
      </section>
    </div>
  );
};

export default ProductDetail;
