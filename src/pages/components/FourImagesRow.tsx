import React from "react";
import { Link } from "react-router-dom";

const FourImagesRow: React.FC = () => {
  const items = [
    { src: "/images/home14/img1.jpg", link: "/category/skincare" },
    { src: "/images/home14/img2.jpg", link: "/category/makeup" },
    { src: "/images/home14/img3.jpg", link: "/category/perfume" },
    { src: "/images/home14/img4.jpg", link: "/category/body-care" },
  ];

  return (
    <section className="four-images-section">
      <div className="four-images-container">
        {items.map((item, index) => (
          <Link to={item.link} key={index} className="image-box">
            <img src={item.src} alt={`Image ${index + 1}`} />
          </Link>
        ))}
      </div>

      <style>{`
        /* 🔹 Toàn bộ section full màn hình thật */
        .four-images-section {
          width: 100vw;
          position: relative;
          left: 50%;
          right: 50%;
          margin-left: -50vw;
          margin-right: -50vw;
          background: #fff;
          padding: 40px 0;
          overflow: hidden;
        }

        /* 🔹 Bọc 4 ảnh canh giữa */
        .four-images-container {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 20px;
          width: 100%;
          max-width: 1600px;
          margin: 0 auto;
          padding: 0 20px;
          box-sizing: border-box;
        }

        /* 🔹 Từng ảnh */
        .image-box {
          flex: 1;
          max-width: 350px;
          overflow: hidden;
          border-radius: 12px;
          display: block;
          transition: transform 0.3s ease;
        }

        .image-box img {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 12px;
          transition: transform 0.4s ease;
        }

        .image-box:hover img {
          transform: scale(1.05);
        }

        /* Responsive */
        @media (max-width: 992px) {
          .four-images-container {
            flex-wrap: wrap;
          }
          .image-box {
            flex: 1 1 calc(50% - 20px);
            max-width: calc(50% - 20px);
          }
        }

        @media (max-width: 600px) {
          .image-box {
            flex: 1 1 100%;
            max-width: 100%;
          }
        }
      `}</style>
    </section>
  );
};

export default FourImagesRow;
