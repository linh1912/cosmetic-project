import React, { useState } from "react";
import { CloseOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import "../../../styles/cart.css";

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
};

type CartItem = {
  id: string;
  name: string;
  sku: string;
  image: string;
  price: number;
  qty: number;
};

const initialItems: CartItem[] = [
  {
    id: "1",
    name: "Son Thỏi Lì Mịn Dear Dahlia Lip Paradise (3.2g)",
    sku: "SKU: 11103082",
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=400&q=80",
    price: 829000,
    qty: 1,
  },
  {
    id: "2",
    name: "Kem Dưỡng Ẩm Ban Ngày Lani Hydration Cream",
    sku: "SKU: 11294823",
    image:
      "https://images.unsplash.com/photo-1585386959984-a4155223f3f8?auto=format&fit=crop&w=400&q=80",
    price: 459000,
    qty: 2,
  },
];

const CartDrawer: React.FC<CartDrawerProps> = ({ open, onClose }) => {
  const [items, setItems] = useState<CartItem[]>(initialItems);
  const navigate = useNavigate();

  // tăng / giảm số lượng, nếu = 0 thì xoá item
  const updateQty = (id: string, change: number) => {
    setItems((prev) =>
      prev
        .map((it) =>
          it.id === id ? { ...it, qty: it.qty + change } : it
        )
        .filter((it) => it.qty > 0)
    );
  };

  const total = items.reduce(
    (sum, it) => sum + it.qty * it.price,
    0
  );

  const formatVND = (n: number) =>
    n.toLocaleString("vi-VN", { maximumFractionDigits: 0 }) + "đ";

  const handleCheckout = () => {
    onClose();
    navigate("/user/checkout");
  };

  if (!open) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="cart-header">
          <span>Giỏ hàng của tôi</span>
          <button onClick={onClose}>
            <CloseOutlined />
          </button>
        </div>

        {/* Danh sách sản phẩm */}
        <div className="cart-list">
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <p className="cart-item-name">{item.name}</p>
                <p className="cart-item-sku">{item.sku}</p>

                <div className="cart-item-actions">
                  <div className="cart-qty">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, -1)}
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                  <p className="cart-item-price">
                    {formatVND(item.price * item.qty)}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {items.length === 0 && (
            <div className="cart-empty">
              Giỏ hàng của bạn đang trống.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="cart-footer">
          <div className="cart-summary">
            <span>Tổng cộng:</span>
            <span className="cart-total">{formatVND(total)}</span>
          </div>
          <button
            className="cart-checkout-btn"
            type="button"
            onClick={handleCheckout}
          >
            Thanh toán
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
