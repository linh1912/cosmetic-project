import React from "react";

const AboutSection: React.FC = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <h2 className="about-title animate-float">
          <span className="highlight">Khám phá vẻ đẹp tự nhiên</span>  
          – nơi hội tụ những <span className="highlight">sản phẩm chăm sóc da </span> dành riêng cho bạn.
        </h2>
        <p className="about-subtitle animate-fade">
          Chúng tôi mang đến sự tinh tế trong từng sản phẩm – giúp bạn tỏa sáng mỗi ngày theo cách riêng.
        </p>
      </div>

      <style>
        {`
        .about-section {
          background: #fff;
          padding: 120px 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          text-align: center;
          overflow: hidden;
        }

        .about-container {
          max-width: 950px;
          margin: 0 auto;
        }

        .about-title {
          font-family: "Poppins", "Helvetica Neue", Helvetica, Arial, sans-serif;
          font-size: 2.4rem;
          font-weight: 600;
          line-height: 1.6;
          color: #111;
          letter-spacing: 0.3px;
          margin: 0 0 16px 0;
        }

        .highlight {
          color: #d62460;
          font-weight: 700;
        }

        .about-subtitle {
          font-family: "Poppins", sans-serif;
          font-size: 1.1rem;
          color: #555;
          line-height: 1.7;
          margin-top: 8px;
        }

        /* 🌸 Hiệu ứng chữ “thở” nhẹ nhàng */
        @keyframes floatText {
          0% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0); }
        }

        .animate-float {
          animation: floatText 4s ease-in-out infinite;
        }

        /* 🌸 Hiệu ứng mờ sáng dần nhẹ */
        @keyframes fadePulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.75; }
        }

        .animate-fade {
          animation: fadePulse 5s ease-in-out infinite;
        }

        /* Responsive */
        @media (max-width: 991px) {
          .about-title {
            font-size: 2rem;
            line-height: 1.4;
          }
          .about-subtitle {
            font-size: 1rem;
          }
        }

        @media (max-width: 600px) {
          .about-title {
            font-size: 1.6rem;
            line-height: 1.4;
          }
          .about-subtitle {
            font-size: 0.95rem;
          }
        }
      `}
      </style>
    </section>
  );
};

export default AboutSection;
