import React from "react";

const AboutSection: React.FC = () => {
  return (
    <>
      {/* ==== SECTION 1 ==== */}
      <section className="about-section first">
        <div className="about-container">
          {/* Ảnh trái */}
          <div className="about-image">
            <img src="/images/home25/about-side.png" alt="Lani Model" />
          </div>

          {/* Chữ phải */}
          <div className="about-text">
            <h2>VỀ LANI BEAUTY</h2>
            <p>
              <strong>Lani Beauty</strong> là thương hiệu mỹ phẩm hướng đến vẻ đẹp tự nhiên,
              thanh lịch và sang trọng của người phụ nữ hiện đại. Chúng tôi tin rằng
              mỗi người phụ nữ đều xứng đáng được tỏa sáng theo cách riêng của mình.
            </p>
            <p>
              Từ năm 2024, Lani Beauty không chỉ mang đến các sản phẩm chất lượng cao,
              mà còn tạo ra trải nghiệm mua sắm đầy cảm xúc và cảm hứng.
            </p>
          </div>
        </div>
      </section>

      {/* ==== SECTION 2 ==== */}
      <section className="about-section reverse second">
        <div className="about-container">
          {/* Ảnh phải */}
          <div className="about-image">
            <img src="/images/home25/about2.png" alt="Lani Product" />
          </div>

          {/* Chữ trái */}
          <div className="about-text">
            <h2>SỨ MỆNH CỦA CHÚNG TÔI</h2>
            <p>
              Lani Beauty mong muốn lan tỏa thông điệp về vẻ đẹp tự nhiên – nơi
              làn da được chăm sóc đúng cách, mang lại sự tự tin và năng lượng tích cực.
            </p>
            <p>
              Chúng tôi đặt chất lượng lên hàng đầu, cam kết mang đến các sản phẩm
              an toàn, lành tính, và thân thiện với môi trường – vì một tương lai bền vững.
            </p>
          </div>
        </div>
      </section>

      {/* ==== CSS ==== */}
      <style>{`
        .about-section {
          width: 100%;
          background: none;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Playfair Display', serif;
          color: #333;
          padding: 80px 0;
        }

        /* Section 1 cách header xa hơn */
        .about-section.first {
          padding-top: 180px; /* cách header nhiều hơn */
        }

        /* Section 2 giữ nguyên */
        .about-section.second {
          padding-top: 40px;
        }

        .about-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
          padding: 0 40px;
          gap: 60px;
        }

        .about-section.reverse .about-container {
          flex-direction: row-reverse;
        }

        .about-text {
          flex: 1;
          max-width: 550px;
        }

        .about-text h2 {
          font-size: 42px;
          color: #d87093;
          margin-bottom: 24px;
          text-transform: uppercase;
        }

        .about-text p {
          font-size: 18px;
          color: #555;
          line-height: 1.8;
          margin-bottom: 18px;
        }

        .about-image img {
          width: 480px;
          border-radius: 24px;
          box-shadow: 0 6px 25px rgba(0, 0, 0, 0.25);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .about-image img:hover {
          transform: scale(1.03);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35);
        }

        @media (max-width: 992px) {
          .about-container {
            flex-direction: column;
            text-align: center;
            gap: 40px;
          }
          .about-text, .about-image {
            max-width: 100%;
          }
          .about-image img {
            width: 80%;
          }
        }
      `}</style>
    </>
  );
};

export default AboutSection;
