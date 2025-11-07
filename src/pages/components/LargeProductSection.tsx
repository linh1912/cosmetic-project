import React from "react";

const LargeProductSection: React.FC = () => {
  return (
    <section className="three-image-section">
      <div className="three-image-wrapper">
        <div className="image-item">
          <img src="/images/home25/item1.jpg" alt="Ảnh 1" />
        </div>
        <div className="image-item">
          <img src="/images/home25/item2.jpg" alt="Ảnh 2" />
        </div>
        <div className="image-item">
          <img src="/images/home25/item3.jpg" alt="Ảnh 3" />
        </div>
      </div>

      <style>{`
        .three-image-section {
          width: 100%;
          padding: 60px 0;
          background: transparent;
          display: flex;
          justify-content: center;
          margin-top: -100px;
          margin-left:-30px;
          margin-right:-30px;
          
        }

        .three-image-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 30px;
          width: 100%;
          max-width: 1400px;
        }

        .image-item {
          flex: 1;
          overflow: hidden;
          transition: transform 0.3s ease;
        }

        .image-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .image-item:hover img {
          transform: scale(1.08);
          cursor: pointer;
        }

        /* Responsive: Khi nhỏ lại thì ảnh xếp dọc */
        @media (max-width: 991px) {
          .three-image-wrapper {
            flex-direction: column;
            gap: 20px;
          }

          .image-item {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};

export default LargeProductSection;
