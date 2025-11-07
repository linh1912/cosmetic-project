// src/pages/user/CategoriesPage.tsx
import React, { useMemo, useState } from "react";
import { Typography, Divider, Row, Col, Select, Pagination } from "antd";
import { useParams } from "react-router-dom";
import FilterPanel, { type Filters } from "../../pages/components/product/FilterPanel";
import ProductGrid from "../../pages/components/product/ProductGrid";
import RelatedProducts from "../../pages/components/product/RelatedProducts";
import { queryByParent, type Product } from "../../data/mockCatalog";

const { Title } = Typography;
const PAGE_SIZE = 12;

const CategoriesPage: React.FC = () => {
  const { parentId = "all" } = useParams();
  const allProducts: Product[] = useMemo(
    () => queryByParent(parentId),
    [parentId]
  );

  const [filters, setFilters] = useState<Filters | null>(null);
  const [sort, setSort] = useState<"priceAsc" | "priceDesc">("priceAsc");
  const [page, setPage] = useState(1);

  const filteredAndSorted = useMemo(() => {
    let data = [...allProducts];

    if (filters) {
      const [min, max] = filters.priceRange;
      data = data.filter((p) => p.price >= min && p.price <= max);

      if (filters.brand && filters.brand !== "all") {
        data = data.filter((p) => p.brand === filters.brand);
      }

      // hiện tại mock product chưa có variants, nên mình chưa filter theo variants
    }

    data.sort((a, b) =>
      sort === "priceAsc" ? a.price - b.price : b.price - a.price
    );

    return data;
  }, [allProducts, filters, sort]);

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredAndSorted.slice(start, start + PAGE_SIZE);
  }, [filteredAndSorted, page]);

  const handleFilterChange = (f: Filters) => {
    setFilters(f);
    setPage(1);
  };

  const handleSortChange = (value: "priceAsc" | "priceDesc") => {
    setSort(value);
    setPage(1);
  };

  return (
    <div style={{ padding: "120px 24px 80px" }}>
      <Title level={2}>Danh mục: {parentId}</Title>
      <Divider />
      <Row gutter={[32, 32]}>
        <Col xs={24} md={7} lg={6}>
          <FilterPanel
            onFilterChange={handleFilterChange}
            variantOptions={{
              "Loại da": ["Khô", "Dầu", "Hỗn hợp", "Nhạy cảm"],
              "Nhu cầu": ["Dưỡng ẩm", "Làm sạch", "Chống nắng"],
            }}
          />
        </Col>

        <Col xs={24} md={17} lg={18}>
          {/* header: tổng sản phẩm + sort */}
          <div
            style={{
              marginBottom: 16,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>{filteredAndSorted.length} sản phẩm</span>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 13, color: "#555" }}>
                Sắp xếp theo:
              </span>
              <Select
                style={{ width: 180 }}
                value={sort}
                onChange={handleSortChange}
                options={[
                  { value: "priceAsc", label: "Giá tăng dần" },
                  { value: "priceDesc", label: "Giá giảm dần" },
                ]}
              />
            </div>
          </div>

          <ProductGrid products={paginated} columns={3} />

          <div style={{ marginTop: 24, textAlign: "center" }}>
            <Pagination
              current={page}
              pageSize={PAGE_SIZE}
              total={filteredAndSorted.length}
              onChange={setPage}
            />
          </div>

          <Divider />
          <RelatedProducts categoryId={parentId} />
        </Col>
      </Row>
    </div>
  );
};

export default CategoriesPage;
