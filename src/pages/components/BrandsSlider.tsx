import React, { useEffect, useRef, useState } from "react";

const BrandsSlider: React.FC = () => {
 
  const brands = [
    { src: "/images/home14/brand-img-1.png", link: "https://www.loreal.com/" },
    { src: "/images/home14/brand-img-2.png", link: "https://www.maybelline.com/" },
    { src: "/images/home14/brand-img-3.png", link: "https://www.dior.com/" },
    { src: "/images/home14/brand-img-4.png", link: "https://www.lancome.com/" },
    { src: "/images/home14/brand-img-5.png", link: "https://www.estee-lauder.com/" },
    { src: "/images/home14/brand-img-6.png", link: "https://www.innisfree.com/" },
    { src: "/images/home14/brand-img-7.png", link: "https://www.macys.com/" },
    { src: "/images/home14/brand-img-8.png", link: "https://www.narscosmetics.com/" },
    { src: "/images/home14/brand-img-9.png", link: "https://www.shiseido.com/" },
  ];

  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const totalWidth = container.scrollWidth / 2;
    const speed = 1.1; // tốc độ di chuyển
    let requestId: number;

    const animate = () => {
      setOffset((prev) => {
        const next = prev + speed;
        return next >= totalWidth ? 0 : next;
      });
      requestId = requestAnimationFrame(animate);
    };

    requestId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestId);
  }, []);

  return (
    <section className="brands-area">
      <div
        className="brands-container"
        ref={containerRef}
        style={{ transform: `translateX(-${offset}px)` }}
      >
        {brands.concat(brands).map((brand, idx) => (
          <div className="brand-item" key={idx}>
            <a href={brand.link} target="_blank" rel="noopener noreferrer">
              <img src={brand.src} alt={`Brand ${idx + 1}`} />
            </a>
          </div>
        ))}
      </div>

      <style>{`
        .brands-area {
          position: relative;
          width: 100vw;
          overflow: hidden;
          padding: 35px 0;
          background: #fff;
          display: flex;
          justify-content: center;
          align-items: center;
          box-sizing: border-box;
          border-top: 1px solid #f1f1f1;
          border-bottom: 1px solid #f1f1f1;
          margin-top: -190px;
        }

        .brands-container {
          display: flex;
          gap: 80px;
          align-items: center;
          transition: transform 0.02s linear;
          will-change: transform;
        }

        .brand-item {
          flex: 0 0 auto;
          width: 160px;               /* ✅ to hơn */
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .brand-item a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
        }

        .brand-item img {
          max-height: 90px;           /* ✅ ảnh to hơn */
          width: auto;
          object-fit: contain;
          display: block;
          transition: all 0.35s ease;
          filter: brightness(0.92);
        }

        .brand-item img:hover {
          transform: scale(1.12);
          filter: brightness(1);
        }

        @media (max-width: 1200px) {
          .brands-container { gap: 60px; }
          .brand-item { width: 130px; }
          .brand-item img { max-height: 75px; }
        }

        @media (max-width: 768px) {
          .brands-container { gap: 40px; }
          .brand-item { width: 110px; }
          .brand-item img { max-height: 60px; }
        }

        @media (max-width: 480px) {
          .brands-container { gap: 25px; }
          .brand-item { width: 90px; }
          .brand-item img { max-height: 45px; }
        }
      `}</style>
    </section>
  );
};

export default BrandsSlider;
