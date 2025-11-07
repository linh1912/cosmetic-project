import React, { useRef, useEffect, useState } from "react";

const TestimonialSection: React.FC = () => {
  const testimonials = [
    {
      text: "Lanibeauty có rất nhiều sản phẩm chất lượng, từ dưỡng da đến trang điểm. Tôi luôn tin tưởng mua sắm ở đây vì giao hàng nhanh và tư vấn tận tình.",
      name: "— Minh T, Hà Nội",
    },
    {
      text: "Mỗi lần mua sản phẩm tại Lanibeauty đều rất hài lòng. Sản phẩm chính hãng, chất lượng và giá cả hợp lý.",
      name: "— Lan H, TP.HCM",
    },
    {
      text: "Dịch vụ khách hàng của Lanibeauty tuyệt vời. Nhân viên nhiệt tình tư vấn giúp tôi chọn được sản phẩm phù hợp với da.",
      name: "— Thảo N, Đà Nẵng",
    },
    {
      text: "Mỹ phẩm tại Lanibeauty luôn đa dạng và cập nhật xu hướng mới. Tôi rất thích mua sắm tại đây vì uy tín và chất lượng.",
      name: "— Huyền P, Hải Phòng",
    },
    {
      text: "Lanibeauty là nơi tôi tin tưởng để chăm sóc da. Giao hàng nhanh, đóng gói cẩn thận, sản phẩm chuẩn chính hãng.",
      name: "— Quỳnh A, Cần Thơ",
    },
  ];

  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let animationFrame: number;
    const speed = 0.5;

    const slide = () => {
      if (containerRef.current) {
        const totalWidth = containerRef.current.scrollWidth / 2;
        setOffset((prev) => (prev + speed >= totalWidth ? 0 : prev + speed));
      }
      animationFrame = requestAnimationFrame(slide);
    };

    slide();
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <section className="testimonial-section">
      <div className="container">
        <div className="testimonial-wrapper">
          <div className="testimonial-left">
            <div
              className="testimonial-slider"
              ref={containerRef}
              style={{ transform: `translateX(-${offset}px)` }}
            >
              {testimonials.concat(testimonials).map((t, idx) => (
                <div className="testimonial-item" key={idx}>
                  <h6 className="subtitle">ĐÁNH GIÁ KHÁCH HÀNG</h6>
                  <ul className="ratings">
                    {[...Array(5)].map((_, i) => (
                      <li key={i}>★</li>
                    ))}
                  </ul>
                  <div className="text">{t.text}</div>
                  <h5 className="name">{t.name}</h5>
                </div>
              ))}
            </div>
          </div>

          <div className="testimonial-right">
            <img src="/images/home25/testimonial.jpg" />
          </div>
        </div>
      </div>

      <style>{`
        .testimonial-section {
           background: #fffef7;
          padding: 50px 0;
        }

        .testimonial-wrapper {
          display: flex;
          align-items: center;
          gap: 40px;
        }

        .testimonial-left {
          flex: 1;
          overflow: hidden;
        }
        .testimonial-slider {
          display: flex;
          gap: 30px;
          transition: transform 0.02s linear;
        }

        .testimonial-item {
          flex: 0 0 300px;
          background: #fff;
          border-radius: 10px;
          padding: 20px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.05);
        }
        .testimonial-item .subtitle {
          font-size: 0.9rem;
          color: #888;
          margin-bottom: 10px;
        }
        .testimonial-item .ratings {
          display: flex;
          gap: 4px;
          margin-bottom: 15px;
          color: #f5c518;
        }
        .testimonial-item .text {
          font-size: 1rem;
          color: #111;
          margin-bottom: 15px;
          line-height: 1.6;
        }
        .testimonial-item .name {
          font-size: 1rem;
          font-weight: 600;
          color: #221f17;
        }

        .testimonial-right {
          flex: 1;
        }
        .testimonial-right img {
          width: 75%; /* ảnh bé hơn */
          border-radius: 10px;
          display: block;
          margin: 0 auto;
        }

        @media (max-width: 992px) {
          .testimonial-wrapper {
            flex-direction: column;
          }
          .testimonial-left, .testimonial-right {
            width: 100%;
          }
          .testimonial-slider {
            justify-content: center;
          }
          .testimonial-right img {
            width: 60%; /* ảnh nhỏ hơn trên mobile */
          }
        }
      `}</style>
    </section>
  );
};

export default TestimonialSection;
