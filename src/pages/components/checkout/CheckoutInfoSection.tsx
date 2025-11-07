import React from "react";

const CheckoutInfoSection: React.FC = () => {
  return (
    <section className="checkout-card">
      <h2 className="checkout-title">Thông tin thanh toán</h2>

      <div className="checkout-two-cols">
        <div className="checkout-field">
          <label>Tên</label>
          <input placeholder="Tên" />
        </div>
        <div className="checkout-field">
          <label>Họ</label>
          <input placeholder="Họ" />
        </div>
      </div>

      <div className="checkout-two-cols">
        <div className="checkout-field">
          <label>+84</label>
          <input placeholder="Số điện thoại" />
        </div>
        <div className="checkout-field">
          <label>Email</label>
          <input placeholder="Email" />
        </div>
      </div>

      <h3 className="checkout-subtitle">Thông tin nhận hàng</h3>

      <div className="checkout-two-cols">
        <div className="checkout-field">
          <label>Tỉnh/Thành phố</label>
          <select defaultValue="">
            <option value="" disabled>
              Tỉnh/Thành phố
            </option>
          </select>
          <p className="checkout-error">Tỉnh/Thành phố là bắt buộc</p>
        </div>

        <div className="checkout-field">
          <label>Quận/Huyện</label>
          <select defaultValue="">
            <option value="" disabled>
              Quận/Huyện
            </option>
          </select>
          <p className="checkout-error">Quận/Huyện là bắt buộc</p>
        </div>
      </div>

      <div className="checkout-two-cols">
        <div className="checkout-field">
          <label>Phường/Xã</label>
          <select defaultValue="">
            <option value="" disabled>
              Phường/Xã
            </option>
          </select>
          <p className="checkout-error">Phường/Xã là bắt buộc</p>
        </div>
        <div className="checkout-field">
          <label>Tòa nhà, số nhà, tên đường</label>
          <input placeholder="VD: 123, Nguyễn Văn A" />
        </div>
      </div>

      <div className="checkout-field">
        <label>Tên địa chỉ (VD: Văn phòng, Nhà,...)</label>
        <input placeholder="Tên địa chỉ" />
      </div>

      <div className="checkout-toggle-row">
        <span>Tạo tài khoản với thông tin này</span>
        <div className="checkout-toggle">
          <button className="active">Có</button>
          <button>Không</button>
        </div>
      </div>
    </section>
  );
};

export default CheckoutInfoSection;
