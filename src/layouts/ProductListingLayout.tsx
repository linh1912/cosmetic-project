import React, { useState } from "react";
import { Row, Col, Typography, Select, Pagination } from "antd";
import { Link, useParams } from "react-router-dom";
import FilterPanel from "../pages/components/product/FilterPanel";
import ProductCard, {
  type Product,
} from "../pages/components/product/ProductCard";

import "../styles/listingproduct.css";

const { Title } = Typography;

// Mock data tạm
const mockProducts: Product[] = [
  {
    id: "sp1",
    name: "Son dưỡng môi Lani Beauty",
    price: 189000,
    compareAt: 210000,
    images: ["https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80"],
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
    discountPercent: 10,
    rating: 4.8,
    ratingCount: 122,
  },
  {
    id: "sp2",
    name: "Kem chống nắng Daily UV",
    price: 259000,
    compareAt: 300000,
    images: ["https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80"],
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
    discountPercent: 14,
    rating: 4.6,
    ratingCount: 98,
  },
];

/* ========= MAP SLUG → TIẾNG VIỆT CÓ DẤU ========= */
const VIETNAMESE_LABEL_MAP: Record<string, string> = {
  all: "Tất cả sản phẩm",
  "tat-ca-san-pham": "Tất cả sản phẩm",

  "trang-iem": "Trang điểm", // slug bị mất đ
  "trang-diem": "Trang điểm",
  "duong-da": "Dưỡng da",
  "cham-soc-da": "Chăm sóc da",
  "cham-soc-toc": "Chăm sóc tóc",

  "son-moi": "Son môi",
  "son-bong": "Son bóng",
  "son-thoi": "Son thỏi",

  "kem-nen": "Kem nền",
  "phan-phu": "Phấn phủ",
  "phan-mat": "Phấn mắt",
};

/* ========= format tên hiển thị ========= */
const formatCategoryLabel = (raw?: string): string => {
  if (!raw) return "Tất cả sản phẩm";

  const slug = raw.toLowerCase();

  if (VIETNAMESE_LABEL_MAP[slug]) {
    return VIETNAMESE_LABEL_MAP[slug];
  }

  const withSpaces = slug.replace(/-/g, " ");
  return withSpaces.charAt(0).toUpperCase() + withSpaces.slice(1);
};

const ProductListingLayout: React.FC = () => {
  const [sort, setSort] = useState<"priceAsc" | "priceDesc">("priceAsc");

  // 👇 dùng type inline, không còn RouteParams()
  const { parentId, childId, subId } = useParams<{
    parentId?: string;
    childId?: string;
    subId?: string;
  }>();

  const currentId = subId || childId || parentId || "all";
  const categoryLabel = formatCategoryLabel(currentId);

  const sortedProducts = [...mockProducts].sort((a, b) =>
    sort === "priceAsc" ? a.price - b.price : b.price - a.price
  );

  return (
    <div className="listing-page">
      {/* Breadcrumb + tiêu đề */}
      <div className="listing-header">
        <div className="listing-heading">
          <div className="listing-breadcrumb">
            <Link to="/user" className="bc-parent">
              Trang chủ
            </Link>
            <span className="bc-sep"> &gt; </span>
            <span className="bc-current">{categoryLabel}</span>
          </div>

          <Title level={2} className="page-title">
            {categoryLabel.toUpperCase()}
          </Title>
        </div>

        <div className="listing-sort">
          <span>Sắp xếp theo:</span>
          <Select
            value={sort}
            style={{ width: 180 }}
            onChange={(v) => setSort(v as "priceAsc" | "priceDesc")}
            options={[
              { value: "priceAsc", label: "Giá tăng dần" },
              { value: "priceDesc", label: "Giá giảm dần" },
            ]}
          />
        </div>
      </div>

      <Row gutter={[12, 24]}>
        <Col xs={24} md={7} lg={6}>
          <div className="listing-filter">
            <FilterPanel
              onFilterChange={() => {}}
              variantOptions={{
                "Loại sản phẩm": ["Dưỡng da", "Trang điểm", "Chăm sóc tóc"],
                "Thương hiệu": [
                  "Lani Beauty",
                  "The Ordinary",
                  "Dear Klairs",
                  "Round Lab",
                ],
              }}
            />
          </div>
        </Col>

        <Col xs={24} md={17} lg={18}>
          <div className="pg-grid cols-4">
            {sortedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                hoverEffect
                showQuickView
              />
            ))}
          </div>

          <div className="listing-pagination">
            <Pagination total={32} pageSize={8} />
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default ProductListingLayout;
