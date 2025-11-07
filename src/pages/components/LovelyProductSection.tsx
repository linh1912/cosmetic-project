import React from "react";

const LovelyProductSection: React.FC = () => {
  const products = [
    { src: "/images/home25/product1.jpg", name: "Kem Dưỡng Ban Ngày SPF15", brand: "TIME MIRACLE", price: "3.335.000 VNĐ" },
    { src: "/images/home25/product2.jpg", name: "Serum Căng Bóng Da", brand: "PURE SKIN", price: "2.250.000 VNĐ" },
    { src: "/images/home25/product3.jpg", name: "Tinh Chất Dưỡng Ẩm Ban Đêm", brand: "AQUA CARE", price: "1.890.000 VNĐ" },
    { src: "/images/home25/product4.jpg", name: "Sữa Rửa Mặt Dịu Nhẹ", brand: "SOFT TOUCH", price: "990.000 VNĐ" },
  ];

  return (
    <section className="lovely-product-section">
      <div className="wide-container">
        {/* Header */}
        <div className="section-header">
          <h2 className="section-title">Bạn có thể thích</h2>
          <a href="/user/shop" className="view-all-btn">Xem tất cả →</a>
        </div>

        {/* Grid */}
        <div className="product-grid">
          {products.map((p, i) => (
            <div key={i} className="product-card">
              <div className="product-image">
                <img src={p.src} alt={p.name} />
                <button className="wishlist-btn" aria-label="Yêu thích">♡</button>

                {/* ✅ Nút thêm vào giỏ hàng hiển thị khi hover */}
                <div className="add-to-cart">
                  <button>🛒 Thêm vào giỏ hàng</button>
                </div>
              </div>

              <div className="product-info">
                <div className="brand">{p.brand}</div>
                <div className="name">{p.name}</div>
                <div className="price">{p.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>
        {`
        .lovely-product-section {
          background: #fff;
          padding-top: 30px;
          padding-bottom: 80px;
          margin-top: 260px;
        }

        .wide-container {
          max-width: 1700px;
          margin: 0 auto;
          padding: 0 60px;
          box-sizing: border-box;
        }

        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 32px;
        }

        .section-title {
          font-size: 26px;
          font-weight: 700;
          color: #111;
          margin: 0;
        }

        .view-all-btn {
          text-decoration: none;
          color: #111;
          font-weight: 600;
          font-size: 14px;
          padding: 6px 12px;
          border-radius: 6px;
          transition: background .2s, color .2s;
        }

        .view-all-btn:hover {
          background: rgba(0, 0, 0, 0.05);
        }

        /* ✅ Lưới sản phẩm */
        .product-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 36px;
        }

        @media (max-width: 1100px) {
          .product-grid { grid-template-columns: repeat(3, 1fr); }
        }

        @media (max-width: 800px) {
          .product-grid { grid-template-columns: repeat(2, 1fr); }
          .wide-container { padding: 0 30px; }
        }

        @media (max-width: 480px) {
          .product-grid { grid-template-columns: 1fr; }
          .wide-container { padding: 0 20px; }
        }

        /* ✅ Card sản phẩm */
        .product-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          transition: transform 0.3s ease;
          position: relative;
        }

        .product-card:hover {
          transform: translateY(-5px);
        }

        /* ✅ Hình ảnh sản phẩm */
        .product-image {
          width: 100%;
          background: #fafafa;
          border-radius: 10px;
          overflow: hidden;
          position: relative;
        }

        .product-image img {
          width: 100%;
          height: 430px;
          object-fit: contain;
          transition: transform 0.4s ease;
          background: #fff;
        }

        .product-card:hover .product-image img {
          transform: scale(1.05);
        }

        /* ✅ Nút wishlist */
        .wishlist-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          background: #fff;
          border: none;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          color: #444;
          box-shadow: 0 6px 18px rgba(0,0,0,0.06);
          cursor: pointer;
          z-index: 2;
        }

        .wishlist-btn:hover {
          color: #e11d48;
        }

        /* ✅ Hiệu ứng thêm vào giỏ */
        .add-to-cart {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(255,255,255,0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
        }

        .product-card:hover .add-to-cart {
          opacity: 1;
          visibility: visible;
        }

        .add-to-cart button {
          background: #111;
          color: #fff;
          border: none;
          padding: 12px 28px;
          border-radius: 30px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .add-to-cart button:hover {
          background: #e11d48;
        }

        /* ✅ Thông tin sản phẩm */
        .product-info {
          margin-top: 18px;
        }

        .brand {
          font-size: 13px;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 6px;
        }

        .name {
          font-size: 16px;
          color: #111;
          font-weight: 600;
          margin-bottom: 8px;
        }

        .price {
          font-size: 15px;
          color: #111;
          font-weight: 700;
        }
      `}
      </style>
    </section>
  );
};

export default LovelyProductSection;
