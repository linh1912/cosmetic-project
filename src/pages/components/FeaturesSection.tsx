import React from "react";

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: "🍃",
      title: "Hoàn toàn tự nhiên",
      text: "Chúng tôi chỉ sử dụng những gì thiên nhiên ban tặng.",
    },
    {
      icon: "💧",
      title: "Không ô nhiễm",
      text: "Giữ cho đại dương của chúng ta sạch và trong.",
    },
    {
      icon: "🐰",
      title: "Không thử nghiệm trên động vật",
      text: "Động vật xứng đáng được tôn trọng.",
    },
  ];

  return (
    <section className="features-section">
      <div className="features-container">
        {features.map((f, idx) => (
          <div className="feature-card" key={idx}>
            <div className="icon">{f.icon}</div>
            <h6 className="title">{f.title}</h6>
            <p className="text">{f.text}</p>
          </div>
        ))}
      </div>

      <style>{`
        /* 🔹 Full width thật sự */
        .features-section {
          width: 100vw;
          position: relative;
          left: 50%;
          right: 50%;
          margin-left: -50vw;
          margin-right: -50vw;
          margin-top: -50px;
          padding: 80px 0;
          background: transparent;
        }

        .features-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: stretch;
          flex-wrap: wrap;
          gap: 30px;
          padding: 0 20px;
          box-sizing: border-box;
        }

        /* 🔸 Card item */
        .feature-card {
          flex: 1 1 30%;
          min-width: 260px;
          background: #fff;
          border-radius: 28px; /* bo góc đậm hơn */
          box-shadow: 0 3px 32px rgba(0,0,0,0.06);
          padding: 45px 30px;
          text-align: center;
          transition: all 0.3s ease;
          cursor: default;
        }

        .feature-card:hover {
          transform: translateY(-10px) scale(1.04);
          box-shadow: 0 20px 35px rgba(0,0,0,0.12);
          border-radius: 48px; /* hover bo tròn rõ hơn */
        }

        .icon {
          font-size: 60px;
          margin-bottom: 22px;
        }

        .title {
          font-size: 1.2rem;
          font-weight: 700;
          color: #222;
          text-transform: uppercase;
          margin-bottom: 12px;
          letter-spacing: 0.5px;
        }

        .text {
          font-size: 1rem;
          color: #555;
          line-height: 1.6;
        }

        /* Responsive */
        @media (max-width: 992px) {
          .features-container {
            justify-content: center;
          }
          .feature-card {
            flex: 1 1 45%;
          }
        }

        @media (max-width: 600px) {
          .feature-card {
            flex: 1 1 100%;
          }
          .icon {
            font-size: 50px;
          }
        }
      `}</style>
    </section>
  );
};

export default FeaturesSection;
