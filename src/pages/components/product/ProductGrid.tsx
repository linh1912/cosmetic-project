// src/pages/components/product/ProductGrid.tsx
import React from "react";
import ProductCard, { type Product } from "./ProductCard";
import "../../../styles/Grid.css";

type Props = {
  products: Product[];
  columns?: 3 | 4;
};

const ProductGrid: React.FC<Props> = ({ products, columns = 4 }) => {
  return (
    <div className={`pg-grid cols-${columns}`}>
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          hoverEffect
          showQuickView
        />
      ))}
    </div>
  );
};

export default ProductGrid;
