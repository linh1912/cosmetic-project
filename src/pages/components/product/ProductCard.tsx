import React, { useEffect, useMemo, useRef, useState } from "react";
import { Modal, Rate } from "antd";
import { useNavigate } from "react-router-dom";
import { HeartOutlined, HeartFilled } from "@ant-design/icons";
import "../../../styles/Card.css";

export type VariantOption = {
  id: string;
  label: string;
  color: string;
  imageIndex?: number;
};

export type Product = {
  id: string;
  name: string;
  image: string;
  images?: string[];
  price: number;
  compareAt?: number;
  discountPercent?: number;
  rating?: number;
  ratingCount?: number;
  variants?: VariantOption[];
  origin?: string;
  sku?: string;
  wishlistCount?: number;
};

const VND = (n: number) =>
  n.toLocaleString("vi-VN", { maximumFractionDigits: 0 }) + "đ";

const demoImages = [
  "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
];

const demoVariants: VariantOption[] = [
  { id: "pink", label: "01 Pink Coral", color: "#51ae68ff", imageIndex: 0 },
  { id: "peach", label: "02 Peach Beige", color: "#ffd3a3", imageIndex: 1 },
  { id: "honey", label: "03 Honey Brown", color: "#b88b5e", imageIndex: 2 },
  { id: "rose", label: "04 Rose Mauve", color: "#b57ea6", imageIndex: 3 },
];

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);

  // Luôn đảm bảo có đúng 4 ảnh để lướt trái/phải
  const images = useMemo(() => {
    const src =
      product.images && product.images.length ? product.images : demoImages;
    if (src.length >= 4) return src.slice(0, 4);
    // thiếu thì bù bằng demoImages
    return [...src, ...demoImages].slice(0, 4);
  }, [product]);

  const variants = useMemo(
    () =>
      product.variants && product.variants.length
        ? product.variants
        : demoVariants,
    [product]
  );

  const [activeImg, setActiveImg] = useState(0);
  const [activeVariantIdx, setActiveVariantIdx] = useState(0);
  const hasVariants = variants.length > 0;
  const activeVariant = hasVariants ? variants[activeVariantIdx] : undefined;

  const slideTimer = useRef<number | null>(null);

  const startSlide = () => {
    if (slideTimer.current || images.length <= 1) return;
    slideTimer.current = window.setInterval(() => {
      setActiveImg((prev) => (prev + 1) % images.length);
    }, 1000);
  };

  const stopSlide = () => {
    if (slideTimer.current) {
      clearInterval(slideTimer.current);
      slideTimer.current = null;
    }
    setActiveImg(0);
  };

  useEffect(() => {
    return () => {
      if (slideTimer.current) {
        clearInterval(slideTimer.current);
        slideTimer.current = null;
      }
    };
  }, []);

  // mở Quick View -> ẩn header
  useEffect(() => {
    if (open) {
      document.body.classList.add("hide-header");
    } else {
      document.body.classList.remove("hide-header");
    }
    return () => {
      document.body.classList.remove("hide-header");
    };
  }, [open]);

  const goDetail = () => navigate(`/user/product/${product.id}`);

  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLiked((prev) => !prev);
  };

  const handleVariantHover = (index: number) => {
    setActiveVariantIdx(index);
    const v = variants[index];
    if (typeof v.imageIndex === "number" && images[v.imageIndex]) {
      setActiveImg(v.imageIndex);
    }
  };

  const prevImage = () => {
    setActiveImg((prev) => (prev - 1 + images.length) % images.length);
  };

  const nextImage = () => {
    setActiveImg((prev) => (prev + 1) % images.length);
  };

  const decQty = () => setQty((q) => Math.max(1, q - 1));
  const incQty = () => setQty((q) => q + 1);

  const ratingValue = product.rating ?? 5;
  const ratingCount = product.ratingCount ?? 43;
  const wishlistCount = product.wishlistCount ?? 12;

  return (
    <>
      {/* CARD SẢN PHẨM */}
      <div
        className="pc-card hover"
        onClick={goDetail}
        onMouseEnter={startSlide}
        onMouseLeave={stopSlide}
      >
        <div className="pc-thumb">
          <img src={images[activeImg]} alt={product.name} />

          <button
            className={`pc-like ${liked ? "is-liked" : ""}`}
            onClick={handleLikeClick}
            type="button"
          >
            {liked ? <HeartFilled /> : <HeartOutlined />}
          </button>

          <button
            className="pc-quick"
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(true);
            }}
          >
            Xem nhanh
          </button>
        </div>

        <div className="pc-name">{product.name}</div>

        <div className="pc-price-row">
          <div className="pc-price">
            <span className="now">{VND(product.price)}</span>
            {product.compareAt && (
              <span className="old">{VND(product.compareAt)}</span>
            )}
          </div>
        </div>

        {hasVariants && (
          <div className="pc-variant-wrap" onClick={(e) => e.stopPropagation()}>
            <div className="pc-variants">
              {variants.slice(0, 4).map((v, index) => (
                <button
                  key={v.id}
                  type="button"
                  className={`pc-variant-dot ${
                    index === activeVariantIdx ? "active" : ""
                  }`}
                  onMouseEnter={() => handleVariantHover(index)}
                >
                  <span
                    className="pc-variant-dot-inner"
                    style={{ background: v.color }}
                  />
                </button>
              ))}
            </div>
            {activeVariant && (
              <div className="pc-variant-label">{activeVariant.label}</div>
            )}
          </div>
        )}

        <div className="pc-stars">
          <Rate
            disabled
            allowHalf
            defaultValue={ratingValue}
            style={{ fontSize: 13 }}
          />
          <span className="pc-count">({ratingCount})</span>
        </div>
      </div>

      {/* MODAL XEM NHANH */}
      <Modal
        open={open}
        onCancel={() => setOpen(false)}
        footer={null}
        closable={false}
        className="qv-modal full-overlay"
        centered
        width={960}
        style={{ top: 0 }}
        bodyStyle={{ padding: 0, borderRadius: 20 }}
        maskStyle={{
          backgroundColor: "rgba(0,0,0,0.75)",
          backdropFilter: "blur(3px)",
        }}
      >
        <div className="qv">
          {/* CỘT ẢNH */}
          <div className="qv-left">
            <div className="qv-main-img-wrap">
              <button
                type="button"
                className="qv-arrow qv-arrow-left"
                onClick={prevImage}
              >
                ‹
              </button>
              <img
                src={images[activeImg]}
                alt={product.name}
                className="qv-img-main"
              />
              <button
                type="button"
                className="qv-arrow qv-arrow-right"
                onClick={nextImage}
              >
                ›
              </button>
            </div>

            <div className="qv-thumb-row">
              {images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  className={`qv-thumb ${idx === activeImg ? "active" : ""}`}
                  onClick={() => setActiveImg(idx)}
                >
                  <img src={img} alt={`${product.name} ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* CỘT THÔNG TIN */}
          <div className="qv-right">
            <h3 className="qv-title">{product.name}</h3>

            <div className="qv-price">
              <span className="now">{VND(product.price)}</span>
              {product.compareAt && (
                <span className="old">{VND(product.compareAt)}</span>
              )}
            </div>

            {/* HÀNG RATING / TIM / XUẤT XỨ / SKU */}
            <div className="qv-meta-row">
              <Rate
                disabled
                allowHalf
                defaultValue={ratingValue}
                style={{ fontSize: 14 }}
              />
              <span className="qv-meta-count">({ratingCount})</span>
              <span className="qv-meta-sep">|</span>
              <HeartFilled className="qv-meta-heart" />
              <span className="qv-meta-like">{wishlistCount}</span>
              {product.origin && (
                <>
                  <span className="qv-meta-sep">|</span>
                  <span className="qv-meta-label">Xuất xứ:</span>
                  <span className="qv-meta-value">{product.origin}</span>
                </>
              )}
              {product.sku && (
                <>
                  <span className="qv-meta-sep">|</span>
                  <span className="qv-meta-label">SKU:</span>
                  <span className="qv-meta-value">{product.sku}</span>
                </>
              )}
            </div>

            {hasVariants && (
              <div className="qv-variants">
                <div className="qv-variant-label">Màu sắc:</div>
                <div className="qv-variant-dots">
                  {variants.map((v, index) => (
                    <button
                      key={v.id}
                      type="button"
                      className={`qv-dot ${
                        index === activeVariantIdx ? "active" : ""
                      }`}
                      style={{ background: v.color }}
                      onMouseEnter={() => handleVariantHover(index)}
                    />
                  ))}
                </div>
                {activeVariant && (
                  <span className="qv-variant-name">{activeVariant.label}</span>
                )}
              </div>
            )}

            {/* SỐ LƯỢNG + THÊM GIỎ HÀNG CÙNG 1 HÀNG */}
            <div className="qv-actions-row">
              <div className="qv-qty-pill">
                <button type="button" onClick={decQty}>
                  –
                </button>
                <span>{qty}</span>
                <button type="button" onClick={incQty}>
                  +
                </button>
              </div>

              <button type="button" className="btn-cart-main btn-cart-inline">
                Thêm vào giỏ
              </button>
              <button type="button" className="btn-buy-main btn-buy-full">
              Mua ngay
            </button>
            </div>

            {/* MUA NGAY FULL-WIDTH BÊN DƯỚI */}
            

            <button
              type="button"
              className="qv-detail-link center"
              onClick={() => {
                setOpen(false);
                goDetail();
              }}
            >
              Xem chi tiết sản phẩm
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default ProductCard;
