// src/pages/components/CartIcon.tsx
import React from "react";
import { Badge } from "antd";
import { ShoppingCartOutlined } from "@ant-design/icons";

const CartIcon: React.FC = () => {
  // Sau này có thể truyền props count / lấy từ Redux; tạm mock 3
  const count = 3;

  return (
    <button type="button" className="header-icon-btn">
      <Badge count={count} size="small">
        <ShoppingCartOutlined />
      </Badge>
    </button>
  );
};

export default CartIcon;
