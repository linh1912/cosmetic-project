import React, { useState, useEffect } from "react";

const BannerSection: React.FC = () => {
  // === 3 banner bên trái ===
  const leftBanners = [
    "/images/home25/banner1.jpg",
    "/images/home25/banner1b.jpg",
    "/images/home25/banner1c.jpg",
  ];

  // === 2 banner bên phải ===
  const rightBanners = [
    "/images/home25/banner2.jpg",
    "/images/home25/banner3.jpg",
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % leftBanners.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [leftBanners.length]);

  return (
    <section className="banner-grid-section">
      <div className="banner-grid-container">
        {/* === SLIDER BÊN TRÁI === */}
        <div className="banner-left">
          {leftBanners.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`Banner ${index + 1}`}
              className={`left-slide ${
                index === currentSlide ? "active" : ""
              }`}
            />
          ))}

          {/* Nút điều hướng */}
          <button
            className="slide-btn prev"
            onClick={() =>
              setCurrentSlide(
                (prev) => (prev - 1 + leftBanners.length) % leftBanners.length
              )
            }
          >
            ‹
          </button>
          <button
            className="slide-btn next"
            onClick={() =>
              setCurrentSlide((prev) => (prev + 1) % leftBanners.length)
            }
          >
            ›
          </button>
        </div>

        {/* === 2 banner tĩnh bên phải === */}
        <div className="banner-right">
          {rightBanners.map((src, index) => (
            <img key={index} src={src} alt={`Banner Right ${index + 1}`} />
          ))}
        </div>
      </div>

      {/* === CSS nội bộ === */}
      <style>
        {`
        /* ==== KHUNG NGOÀI ==== */
        .banner-grid-section {
          width: 100%;
          background: transparent; /* ✅ không có background */
          padding: 20px 30px; /* nhỏ gọn hơn */
          box-sizing: border-box;
          margin-top: 130px; /* cách header */
          margin-left: -20px; 
          
        }

        .banner-grid-container {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 16px;
          max-width: 1300px;
          margin: 0 auto;
          align-items: stretch;
        }

        /* ==== SLIDER BÊN TRÁI ==== */
        .banner-left {
          position: relative;
          overflow: hidden;
          border-radius: 14px;
          height: 400px; /* ✅ nhỏ hơn */
          width: 100%;
        }

        .banner-left img {
          width: 100%;
          height: 100%;
          object-fit: cover; /* ✅ fill full khung */
          object-position: center;
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 1s ease-in-out;
        }

        .banner-left img.active {
          opacity: 1;
          z-index: 2;
        }

        .slide-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background-color: rgba(255, 255, 255, 0.6);
          border: none;
          color: #d63384;
          font-size: 1.8rem;
          cursor: pointer;
          border-radius: 50%;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          z-index: 5;
        }

        .slide-btn:hover {
          background-color: rgba(255, 255, 255, 0.9);
          transform: translateY(-50%) scale(1.1);
        }

        .slide-btn.prev { left: 8px; }
        .slide-btn.next { right: 8px; }

        /* ==== BANNER BÊN PHẢI ==== */
        .banner-right {
          display: grid;
          grid-template-rows: 1fr 1fr;
          gap: 16px;
          height: 400px; /* ✅ cùng chiều cao với banner trái */
          margin-right: -60px; 
        }

        .banner-right img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 14px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .banner-right img:hover {
          transform: scale(1.03);
          box-shadow: 0 10px 20px rgba(255, 105, 180, 0.25);
        }

        /* ==== RESPONSIVE ==== */
        @media (max-width: 1024px) {
          .banner-grid-container {
            grid-template-columns: 1fr;
          }
          .banner-left, .banner-right {
            height: 300px;
          }
          .banner-right {
            grid-template-rows: 1fr 1fr;
          }
        }

        @media (max-width: 768px) {
          .banner-grid-section {
            padding: 16px;
            margin-top: 80px;
          }
          .slide-btn {
            font-size: 1.5rem;
            width: 30px;
            height: 30px;
          }
        }
      `}
      </style>
    </section>
  );
};

export default BannerSection;
