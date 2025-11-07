import React from "react";

const BestSellers: React.FC = () => {
  const products = [
    { image: "/images/home25/product5.jpg", name: "Serum phục hồi da Glow Essence", brand: "Time Miracle", price: "3.335.000₫" },
    { image: "/images/home25/product6.jpg", name: "Cushion chống nắng Clowy", brand: "Time Miracle", price: "2.890.000₫" },
    { image: "/images/home25/product7.jpg", name: "Kem dưỡng da Radiant Shield SPF15", brand: "Time Miracle", price: "1.750.000₫" },
    { image: "/images/home25/product8.jpg", name: "Tinh chất chống lão hóa Anti-Age Elixir", brand: "Time Miracle", price: "4.200.000₫" },
  ];

  return (
    <section className="best-sellers">
      <div className="wide-container">
        {/* Section header */}
        <div className="section-header">
          <h2 className="section-title">Bán Chạy Nhất</h2>
          <a href="/user/shop" className="view-all-btn">Tất cả →</a>
        </div>

        {/* Product grid */}
        <div className="product-grid">
          {products.map((p, i) => (
            <div key={i} className="product-card">
              <div className="product-image">
                <img src={p.image} alt={p.name} />
                <button className="wishlist-btn" aria-label="Wishlist">♡</button>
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
        .best-sellers {
          background: #fff;
          padding-top: 160px;
          padding-bottom: 160px;
        }

        .wide-container {
          max-width: 1700px;
          margin: 0 auto;
          padding: 0 60px;
          box-sizing: border-box;
          margin-top: -390px;
        }

        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 40px;
        }

        .section-title {
          font-size: 28px;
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
          object-fit: cover;
          transition: transform 0.4s ease;
          background: #fff;
        }

        .product-card:hover .product-image img {
          transform: scale(1.05);
        }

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

export default BestSellers;
