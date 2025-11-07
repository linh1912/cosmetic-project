import React, { useEffect } from "react";

const TestimonialSection: React.FC = () => {
  useEffect(() => {
    const slides = document.querySelectorAll(".testimonial-slide");
    let current = 0;

    const showSlide = (index: number) => {
      slides.forEach((slide, i) => {
        (slide as HTMLElement).style.display = i === index ? "block" : "none";
      });
    };

    const nextSlide = () => {
      current = (current + 1) % slides.length;
      showSlide(current);
    };

    showSlide(current);

    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section className="testimonial-section">
        <div className="container">
          <h2 className="title">Khách Hàng Nói Gì Về Chúng Tôi</h2>
          <div className="testimonial-slider">
            <div className="testimonial-slide">
              <div className="quote-icon">❝</div>
              <p className="text">
                “Tôi rất thích các sản phẩm dưỡng da của shop! Mùi thơm nhẹ, thấm
                nhanh và làn da mịn màng thấy rõ sau vài ngày sử dụng.”
              </p>
              <div className="stars">★★★★★</div>
              <h4 className="name">Ngọc Anh</h4>
              <span className="position">Khách hàng thân thiết</span>
            </div>

            <div className="testimonial-slide">
              <div className="quote-icon">❝</div>
              <p className="text">
                “Dịch vụ chăm sóc khách hàng rất chu đáo. Mình được tư vấn đúng
                loại mỹ phẩm phù hợp cho da nhạy cảm — cực kỳ hài lòng!”
              </p>
              <div className="stars">★★★★★</div>
              <h4 className="name">Linh Nguyễn</h4>
              <span className="position">Beauty Blogger</span>
            </div>

            <div className="testimonial-slide">
              <div className="quote-icon">❝</div>
              <p className="text">
                “Giao hàng nhanh, đóng gói cẩn thận và sản phẩm chính hãng. Mình
                chắc chắn sẽ quay lại mua thêm!”
              </p>
              <div className="stars">★★★★★</div>
              <h4 className="name">Hà My</h4>
              <span className="position">Khách hàng mới</span>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        /* 🌸 Tổng thể section */
        .testimonial-section {
          background: linear-gradient(to bottom, #f8f9fb, #ffffff);
          padding: 100px 20px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        /* 💬 Tiêu đề */
        .testimonial-section .title {
          font-size: 2rem;
          color: #d04ea5ff;
          font-weight: 600;
          margin-bottom: 60px;
          position: relative;
          font-family: 'Playfair Display', serif;
        }

        /* 🌷 Slide */
        .testimonial-slide {
          display: none;
          animation: fadeIn 0.8s ease-in-out;
          max-width: 700px;
          margin: 0 auto;
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          padding: 50px 40px;
          position: relative;
        }

        /* ✨ Icon trích dẫn */
        .quote-icon {
          font-size: 40px;
          color: #a3c9c9;
          margin-bottom: 15px;
        }

        /* 🩵 Nội dung */
        .text {
          font-size: 1.1rem;
          color: #555;
          font-style: italic;
          line-height: 1.8;
          margin-bottom: 25px;
        }

        /* ⭐ Sao đánh giá */
        .stars {
          color: #ffb400;
          font-size: 1.2rem;
          letter-spacing: 3px;
          margin-bottom: 15px;
        }

        /* 👩‍🦰 Tên người */
        .name {
          color: #222;
          font-weight: 600;
          font-size: 1.1rem;
        }

        /* 🪞 Vai trò */
        .position {
          color: #888;
          font-size: 0.95rem;
        }

        /* 🌿 Animation */
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* 📱 Responsive */
        @media (max-width: 768px) {
          .testimonial-section {
            padding: 70px 15px;
          }
          .testimonial-slide {
            padding: 40px 25px;
          }
          .testimonial-section .title {
            font-size: 1.6rem;
          }
        }
      `}</style>
    </>
  );
};

export default TestimonialSection;
