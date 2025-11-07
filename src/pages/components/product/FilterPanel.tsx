import React, { useState } from "react";
import {
  Card,
  Slider,
  Button,
  Divider,
  Typography,
  Select,
  Checkbox,
} from "antd";
import type { CheckboxChangeEvent } from "antd/es/checkbox";

const { Title } = Typography;

/** ===== Kiểu dữ liệu ===== */
export type VNDRange = [number, number];

export type Filters = {
  priceRange: VNDRange;
  brand: "all" | "Lani Beauty" | "The Ordinary" | string;
  /** Mỗi nhóm biến thể có nhiều giá trị được chọn */
  variants?: Record<string, string[]>;
};

type Props = {
  /** Emit bộ lọc khi bấm "Áp dụng bộ lọc" */
  onFilterChange?: (filters: Filters) => void;
  /**
   * Các nhóm biến thể tuỳ từng item/category.
   * Ví dụ:
   * {
   *   "Loại da": ["Khô", "Dầu", "Hỗn hợp", "Nhạy cảm"],
   *   "Kết cấu": ["Gel", "Cream", "Serum", "Toner"]
   * }
   */
  variantOptions?: Record<string, string[]>;
  /** (Tuỳ chọn) nhãn thương hiệu tuỳ biến */
  brandOptions?: Array<{ label: string; value: string }>;
};

/** ===== Component ===== */
const FilterPanel: React.FC<Props> = ({
  onFilterChange,
  variantOptions,
  brandOptions = [
    { label: "Tất cả", value: "all" },
    { label: "Lani Beauty", value: "Lani Beauty" },
    { label: "The Ordinary", value: "The Ordinary" },
  ],
}) => {
  const [priceRange, setPriceRange] = useState<VNDRange>([0, 1_000_000]);
  const [brand, setBrand] = useState<Filters["brand"]>("all");
  const [variants, setVariants] = useState<Record<string, string[]>>({});

  /** Sửa lỗi ternary side-effect: dùng if/else rõ ràng */
  const toggleVariant = (grp: string, val: string, isChecked: boolean) => {
    setVariants((prev) => {
      const currentSet = new Set(prev[grp] ?? []);
      if (isChecked) {
        currentSet.add(val);
      } else {
        currentSet.delete(val);
      }
      return { ...prev, [grp]: Array.from(currentSet) };
    });
  };

  const handleApply = () => {
    onFilterChange?.({ priceRange, brand, variants });
  };

  const handleReset = () => {
    setPriceRange([0, 1_000_000]);
    setBrand("all");
    setVariants({});
    onFilterChange?.({ priceRange: [0, 1_000_000], brand: "all", variants: {} });
  };

  return (
    <Card className="fp-card" bordered>
      <Title level={4} className="fp-title">Bộ lọc</Title>
      <Divider />

      {/* ===== Giá ===== */}
      <div className="fp-section">
        <div className="fp-label">Giá (VNĐ)</div>
        <Slider
          range
          min={0}
          max={1_000_000}
          step={50_000}
          value={priceRange}
          onChange={(val) => setPriceRange(val as VNDRange)}
          tooltip={{ formatter: (v) => (v ?? 0).toLocaleString("vi-VN") + " ₫" }}
        />
        <div className="fp-price-text">
          {priceRange[0].toLocaleString("vi-VN")} ₫ –{" "}
          {priceRange[1].toLocaleString("vi-VN")} ₫
        </div>
      </div>

      <Divider />

      {/* ===== Thương hiệu ===== */}
      <div className="fp-section">
        <div className="fp-label">Thương hiệu</div>
        <Select<Filters["brand"]>
          style={{ width: "100%" }}
          value={brand}
          onChange={(v) => setBrand(v)}
          options={brandOptions}
        />
      </div>

      {/* ===== Biến thể động theo danh mục/item ===== */}
      {variantOptions &&
        Object.entries(variantOptions).map(([group, items]) => (
          <div className="fp-section" key={group}>
            <div className="fp-label">{group}</div>
            <div className="fp-variants">
              {items.map((it) => (
                <Checkbox
                  key={it}
                  checked={Boolean(variants[group]?.includes(it))}
                  onChange={(e: CheckboxChangeEvent) =>
                    toggleVariant(group, it, e.target.checked)
                  }
                >
                  {it}
                </Checkbox>
              ))}
            </div>
          </div>
        ))}

      <Divider />

      <div className="fp-actions">
        <Button onClick={handleReset}>Đặt lại</Button>
        <Button type="primary" onClick={handleApply} block>
          Áp dụng bộ lọc
        </Button>
      </div>

      {/* ===== CSS gọn nhẹ cho panel ===== */}
      <style>{`
        .fp-title { margin: 0; font-weight: 800; color: #d02a82; }
        .fp-card { border-radius: 16px; box-shadow: 0 6px 18px rgba(0,0,0,0.05); background: #fff; }
        .fp-section { margin-bottom: 16px; }
        .fp-label { font-weight: 600; margin-bottom: 8px; }
        .fp-price-text { font-size: 13px; color: #555; }
        .fp-variants { display: grid; gap: 8px; }
        .fp-actions { display: grid; grid-template-columns: 120px 1fr; gap: 10px; align-items: center; }
        @media (max-width: 80px) {
          .fp-actions { grid-template-columns: 1fr; }
        }
      `}</style>
    </Card>
  );
};

export default FilterPanel;
