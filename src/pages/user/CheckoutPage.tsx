import React from "react";
import "../../styles/checkout.css";
import CheckoutInfoSection from "../components/checkout/CheckoutInfoSection";
import CheckoutPaymentMethods from "../components/checkout/CheckoutPaymentMethods";
import CheckoutShippingAndExtras from "../components/checkout/CheckoutShippingAndExtras";


const CheckoutPage: React.FC = () => {
  // Mock đơn hàng bên phải
  const items = [
    {
      id: 1,
      name: "Son Thỏi Hiệu Ứng Lì Dear Dahlia Lip Paradise",
      qty: 3,
      price: 829000,
      image:
        "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=200&q=80",
    },
    {
      id: 2,
      name: "Son Kem Peripera Mịn Lì Over Blur",
      qty: 2,
      price: 249000,
      image:
        "https://images.unsplash.com/photo-1585386959984-a4155223f3f8?auto=format&fit=crop&w=200&q=80",
    },
  ];

  const total = items.reduce((sum, it) => sum + it.qty * it.price, 0);

  // Tạm mock: giảm giá & phí ship = 0
  const discount = 0;
  const shippingFee = 0;
  const grandTotal = total - discount + shippingFee;

  const formatVND = (n: number) =>
    n.toLocaleString("vi-VN", { maximumFractionDigits: 0 }) + "đ";

  return (
    <div className="checkout-page">
      {/* Cột trái: 3 block lớn */}
      <div className="checkout-main">
        <CheckoutInfoSection />
        <CheckoutPaymentMethods />
        <CheckoutShippingAndExtras />
      </div>

      {/* Cột phải: Đơn hàng + tổng tiền */}
      <aside className="checkout-summary">
        <h3 className="checkout-summary-title">Đơn hàng</h3>

        {/* Danh sách sản phẩm */}
        <div className="checkout-summary-list">
          {items.map((it) => (
            <div key={it.id} className="checkout-summary-item">
              <img src={it.image} alt={it.name} />
              <div className="checkout-summary-info">
                <p className="checkout-summary-name">{it.name}</p>
                <div className="checkout-summary-meta">
                  <span>x{it.qty}</span>
                  <span>{formatVND(it.price)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Block giống hình bạn gửi: tổng, giảm giá, mã, phí ship, tổng cộng */}
        <div className="checkout-summary-block">
          <div className="checkout-summary-row">
            <span>Tổng giá trị đơn hàng</span>
            <span className="checkout-summary-total-price">
              {formatVND(total)}
            </span>
          </div>

          <div className="checkout-summary-row">
            <span>Giảm giá</span>
            <span className="checkout-summary-discount">
              {formatVND(discount)}
            </span>
          </div>

          <div className="checkout-summary-code-list">
            <div className="checkout-summary-code-pill">
              DDAY T09.2025 - [10+12] COMBO...
            </div>
            <div className="checkout-summary-code-pill">
              DDAY T11.2025 - GIFT ON TOP - ...
            </div>
          </div>

          <div className="checkout-summary-row">
            <span>Phí vận chuyển</span>
            <span>{formatVND(shippingFee)}</span>
          </div>

          <div className="checkout-summary-row checkout-summary-grand">
            <span>Tổng cộng (đã bao gồm VAT)</span>
            <span className="checkout-summary-grand-price">
              {formatVND(grandTotal)}
            </span>
          </div>
        </div>

        <button className="checkout-place-btn" type="button">
          ĐẶT HÀNG
        </button>
        <p className="checkout-note">
          *Vui lòng không hủy đơn hàng khi đã thanh toán*
        </p>
      </aside>
    </div>
  );
};

export default CheckoutPage;
