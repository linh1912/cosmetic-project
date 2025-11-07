// src/pages/components/product/RelatedProducts.tsx
import React, { useMemo } from "react";
import { Typography } from "antd";
import { Link } from "react-router-dom";
import ProductCard, { type Product as CardProduct } from "./ProductCard";

const { Title } = Typography;

type Props = {
  categoryId: string;
};

// ✅ Mock chỉ 2 sản phẩm liên quan + mỗi sản phẩm có 2 ảnh
function mockProducts(categoryId: string): CardProduct[] {
  return Array.from({ length: 2 }).map((_, i) => ({
    id: `${categoryId}-rel-${i + 1}`, // id riêng cho từng sp liên quan
    name: `Sản phẩm liên quan ${i + 1}`,
    brand: i % 2 ? "Lani Beauty" : "Club Clio",
    // Ảnh chính hiển thị trên card
    image: `https://picsum.photos/seed/${categoryId}-rel-main-${i}/900/900`,
    // Chỉ 2 ảnh dùng cho quick view / gallery
    images: Array.from({ length: 2 }).map(
      (_, k) =>
        `https://picsum.photos/seed/${categoryId}-rel-${i}-img-${k}/900/900`
    ),
    price: 249000 + i * 15000,
    compareAt: 299000,
    discountPercent: 15,
    rating: 4.5,
    ratingCount: 98 + i * 2,
  }));
}

const RelatedProducts: React.FC<Props> = ({ categoryId }) => {
  const products = useMemo(() => mockProducts(categoryId), [categoryId]);

  return (
    <section className="rp-wrap">
      <div className="rp-head">
        <Title level={3} className="rp-title">
          Sản phẩm liên quan
        </Title>
        <Link className="rp-all" to={`/user/c/${categoryId}`}>
          Xem tất cả
        </Link>
      </div>

      <div className="rp-grid">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            hoverEffect
            showQuickView
            // ProductCard đã xử lý:
            // - click card → /user/product/{p.id}
            // - click "Xem nhanh" → mở modal quick view (2 ảnh)
          />
        ))}
      </div>

      <style>{`
        :root{
          --brand:#D02A82;
          --ink:#111;
          --bg-soft:#FFF7FB;
          --fz-h2:26px;
        }
        .rp-wrap{
          margin-top: 40px;
          padding: 32px 0 12px;
          background: linear-gradient(180deg,#fff 0%,#fff 50%,var(--bg-soft) 100%);
          font-family:var(--font-sans);
          color:var(--ink);
        }
        .rp-head{
          display:flex;
          justify-content:space-between;
          align-items:center;
          margin-bottom:16px;
        }
        .rp-title{
          margin:0;
          font-size:var(--fz-h2);
          font-weight:800;
          color:var(--brand);
        }
        .rp-all{
          font-weight:700;
          text-transform:uppercase;
          color:var(--ink);
          font-size:14px;
          letter-spacing:.4px;
        }
        /* ✅ Mỗi hàng tối đa 4 card, card sẽ tự nhỏ lại */
        .rp-grid{
          display:grid;
          grid-template-columns:repeat(4,minmax(0,1fr));
          gap:24px;
        }
        @media (max-width: 1024px){
          .rp-grid{ grid-template-columns:repeat(3,minmax(0,1fr)); }
        }
        @media (max-width: 768px){
          .rp-grid{ grid-template-columns:repeat(2,minmax(0,1fr)); }
        }
        @media (max-width: 640px){
          .rp-grid{ grid-template-columns:1fr; }
          .rp-title{ font-size:22px; }
        }
      `}</style>
    </section>
  );
};

export default RelatedProducts;
