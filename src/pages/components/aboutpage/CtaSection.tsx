import React, { useEffect } from "react";

const CtaSection: React.FC = () => {
  useEffect(() => {
    const handleScroll = () => {
      const section = document.querySelector(".cta-section") as HTMLElement;
      const overlay = document.querySelector(".cta-overlay") as HTMLElement;
      if (section && overlay) {
        const rect = section.getBoundingClientRect();
        const visible = Math.max(0, window.innerHeight - rect.top);
        const progress = Math.min(1, visible / (window.innerHeight * 1.2));
        overlay.style.transform = `translateY(${100 - progress * 100}%)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <section className="cta-section">
        <div className="cta-overlay"></div>
        <div className="cta-content">
          <h2>THIẾT KẾ TẠI VIỆT NAM</h2>
          <p>
            Toàn bộ sản phẩm của <strong>Lani Beauty</strong> được thiết kế tinh
            tế, sản xuất với quy trình tiêu chuẩn quốc tế và niềm tự hào Việt
            Nam.
          </p>
        </div>
      </section>

      <style>{`
        .cta-section {
          position: relative;
          width: 100%;
          height: 100vh;
          background: url("/images/home25/cta-bg.jpg") center/cover no-repeat fixed;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .cta-content {
          position: relative;
          z-index: 2;
          text-align: center;
          color: white;
          font-family: 'Playfair Display', serif;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
        }

        .cta-content h2 {
          font-size: 48px;
          font-weight: bold;
          margin-bottom: 20px;
          color: white;
        }

        .cta-content p {
          font-size: 20px;
          line-height: 1.6;
          max-width: 700px;
          margin: 0 auto;
        }

        /* Lớp trắng mờ trượt từ dưới lên */
        .cta-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 120%;
          background: linear-gradient(to top, rgba(255, 255, 255, 0.9), transparent);
          transform: translateY(100%);
          transition: transform 0.4s ease-out;
          z-index: 1;
        }

        @media (max-width: 768px) {
          .cta-content h2 {
            font-size: 34px;
          }
          .cta-content p {
            font-size: 16px;
            padding: 0 20px;
          }
        }
      `}</style>
    </>
  );
};

export default CtaSection;
