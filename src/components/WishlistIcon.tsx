// src/pages/components/WishlistIcon.tsx
import React from "react";
import { Badge } from "antd";
import { HeartOutlined } from "@ant-design/icons";

const WishlistIcon: React.FC = () => {
  // Số lượng sản phẩm yêu thích (có thể lấy từ Redux/Context sau)
  const count = 2;

  return (
    <button type="button" className="header-icon-btn wl-trigger">
      <Badge count={count} size="small">
        <HeartOutlined />
      </Badge>
    </button>
  );
};

export default WishlistIcon;