import React from "react";

const CheckoutShippingAndExtras: React.FC = () => {
  return (
    <section className="checkout-card">
      <h2 className="checkout-title">Phương thức vận chuyển</h2>

      <div className="checkout-radio-card">
        <label>
          <input type="radio" name="shipping" defaultChecked />
          <div className="checkout-radio-content">
            <div className="checkout-radio-main">
              <span className="checkout-radio-title">
                Giao hàng tiêu chuẩn (3 - 6 ngày)
              </span>
              <span className="checkout-radio-desc">
                Giao giờ hành chính
              </span>
            </div>
          </div>
        </label>
      </div>

      <div className="checkout-radio-card">
        <label>
          <input type="radio" name="shipping" />
          <div className="checkout-radio-content">
            <div className="checkout-radio-main">
              <span className="checkout-radio-title">
                Giao hàng trong 24h
              </span>
              <span className="checkout-radio-desc">
                *Đặt trước 10h nhận hàng trong ngày, sau 10h nhận ngày hôm sau
              </span>
            </div>
          </div>
        </label>
      </div>

      

      <h3 className="checkout-subtitle">Ghi chú</h3>
      <div className="checkout-field">
        <textarea rows={3} placeholder="Ghi chú cho đơn hàng (nếu có)" />
      </div>

     

      <h3 className="checkout-subtitle">Coupon &amp; Voucher</h3>
      <div className="checkout-coupon-row">
        <input placeholder="Nhập mã giảm giá (nếu có)" />
        <button className="checkout-apply-btn">Áp dụng</button>
      </div>

      <div className="checkout-field">
        <label>Bạn có phiếu mua hàng?</label>
        <select defaultValue="">
          <option value="" disabled>
            Chọn chương trình
          </option>
        </select>
      </div>
    </section>
  );
};

export default CheckoutShippingAndExtras;
