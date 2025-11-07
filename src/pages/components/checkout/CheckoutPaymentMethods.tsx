import React, { useState } from "react";

type PaymentMethod = "cod" | "zalopay" | "payoo" | "momo";

const CheckoutPaymentMethods: React.FC = () => {
  const [selected, setSelected] = useState<PaymentMethod>("cod");

  return (
    <section className="checkout-card">
      <h2 className="checkout-title">Phương thức thanh toán</h2>

      {/* COD */}
      <div
        className={`checkout-radio-card ${
          selected === "cod" ? "active" : ""
        }`}
        onClick={() => setSelected("cod")}
      >
        <label>
          <input
            type="radio"
            name="payment"
            checked={selected === "cod"}
            onChange={() => setSelected("cod")}
          />
          <div className="checkout-radio-content">
            <div className="checkout-radio-main">
              <span className="checkout-radio-title">
                Trả tiền mặt khi nhận hàng (COD)
              </span>
              <span className="checkout-radio-desc">
                Thanh toán khi nhận hàng, không cần chuyển khoản trước
              </span>
            </div>
            <img
              src="https://cdn-icons-png.flaticon.com/512/2331/2331941.png"
              alt="COD"
              className="checkout-payment-icon"
            />
          </div>
        </label>
      </div>

      {/* ZaloPay */}
      <div
        className={`checkout-radio-card ${
          selected === "zalopay" ? "active" : ""
        }`}
        onClick={() => setSelected("zalopay")}
      >
        <label>
          <input
            type="radio"
            name="payment"
            checked={selected === "zalopay"}
            onChange={() => setSelected("zalopay")}
          />
          <div className="checkout-radio-content">
            <div className="checkout-radio-main">
              <span className="checkout-radio-title">
                Thanh toán qua ZaloPay
              </span>
              <span className="checkout-radio-desc">
                Hỗ trợ thẻ ATM nội địa & ngân hàng liên kết ZaloPay
              </span>
            </div>
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/64/ZaloPay_logo.svg"
              alt="ZaloPay"
              className="checkout-payment-icon"
            />
          </div>
        </label>
      </div>

      {/* Payoo */}
      <div
        className={`checkout-radio-card ${
          selected === "payoo" ? "active" : ""
        }`}
        onClick={() => setSelected("payoo")}
      >
        <label>
          <input
            type="radio"
            name="payment"
            checked={selected === "payoo"}
            onChange={() => setSelected("payoo")}
          />
          <div className="checkout-radio-content">
            <div className="checkout-radio-main">
              <span className="checkout-radio-title">
                Thẻ ATM / Visa / Master / QR Pay qua Payoo
              </span>
              <span className="checkout-radio-desc">
                Thanh toán bằng thẻ ngân hàng hoặc quét mã QR
              </span>
            </div>
            <img
              src="https://upload.wikimedia.org/wikipedia/vi/8/8e/Payoo_logo.png"
              alt="Payoo"
              className="checkout-payment-icon"
            />
          </div>
        </label>
      </div>

      {/* MoMo */}
      <div
        className={`checkout-radio-card ${
          selected === "momo" ? "active" : ""
        }`}
        onClick={() => setSelected("momo")}
      >
        <label>
          <input
            type="radio"
            name="payment"
            checked={selected === "momo"}
            onChange={() => setSelected("momo")}
          />
          <div className="checkout-radio-content">
            <div className="checkout-radio-main">
              <span className="checkout-radio-title">Ví điện tử MoMo</span>
              <span className="checkout-radio-desc">
                Thanh toán an toàn qua ví MoMo, xác nhận nhanh chóng
              </span>
            </div>
            <img
              src="https://upload.wikimedia.org/wikipedia/vi/f/fe/MoMo_Logo.png"
              alt="MoMo"
              className="checkout-payment-icon"
            />
          </div>
        </label>
      </div>
    </section>
  );
};

export default CheckoutPaymentMethods;
