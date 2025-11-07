import React from "react";
import { CloseOutlined } from "@ant-design/icons";
import "../styles/WishlistDrawer.css";

type WishlistDrawerProps = {
  open: boolean;
  onClose: () => void;
};

const WishlistDrawer: React.FC<WishlistDrawerProps> = ({ open, onClose }) => {
  if (!open) return null;

  const wishlist = [
    {
      id: "1",
      name: "Son kem lì Lani Velvet Tint 01",
      brand: "Lani Beauty",
      image:
        "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=400&q=80",
      price: 189000,
    },
    {
      id: "2",
      name: "Son dưỡng bóng Lani Glow Balm",
      brand: "Lani Beauty",
      image:
        "https://images.unsplash.com/photo-1586495867032-31c04d1b9a35?auto=format&fit=crop&w=400&q=80",
      price: 159000,
    },
  ];

  const formatVND = (n: number) =>
    n.toLocaleString("vi-VN", { maximumFractionDigits: 0 }) + "đ";

  return (
    <div className="wishlist-overlay" onClick={onClose}>
      <div className="wishlist-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="wishlist-header">
          <span>Sản Phẩm Yêu Thích</span>
          <button onClick={onClose}>
            <CloseOutlined />
          </button>
        </div>

        {/* Danh sách sản phẩm */}
        <div className="wishlist-list">
          {wishlist.map((item) => (
            <div key={item.id} className="wishlist-item">
              <img src={item.image} alt={item.name} />
              <div className="wishlist-info">
                <p className="wishlist-brand">{item.brand}</p>
                <p className="wishlist-name">{item.name}</p>
                <p className="wishlist-price">{formatVND(item.price)}</p>

                {/* Hai nút cùng hàng */}
                <div className="wishlist-btn-row">
                  <button className="wishlist-add-btn">Thêm vào giỏ</button>
                  <button className="wishlist-buy-btn">Mua ngay</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WishlistDrawer;
