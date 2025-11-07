import React from "react";
import { useParams } from "react-router-dom";
import ProductListingLayout from "../../../layouts/ProductListingLayout";

// Khai báo lại kiểu level giống bên layout
type Level = "parent" | "child" | "sub" | "unknown";

/**
 * ProductListingPage – dùng chung cho 3 cấp danh mục (cha / con / cháu)
 * - /user/categories/:parentId
 * - /user/collection/:childId
 * - /user/subcategory/:subId
 */
const ProductListingPage: React.FC = () => {
  const params = useParams<{
    parentId?: string;
    childId?: string;
    subId?: string;
  }>();

  // Xác định cấp hiện tại (ép kiểu rõ ràng về Level)
  const level: Level = params.subId
    ? "sub"
    : params.childId
    ? "child"
    : params.parentId
    ? "parent"
    : "unknown";

  // Lấy id danh mục
  const currentId: string =
    params.subId || params.childId || params.parentId || "all";

  return <ProductListingLayout level={level} categoryId={currentId} />;
};

export default ProductListingPage;
