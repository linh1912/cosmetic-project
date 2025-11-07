import React, { useEffect } from "react";
import Swiper from "swiper/bundle";


const HeaderTop: React.FC = () => {
  useEffect(() => {
    new Swiper(".one-grid-slider", {
      slidesPerView: 1,
      loop: true,
      autoplay: { delay: 3000 },
      pagination: { clickable: true },
    });
  }, []);

  return (
    <>
      <style>
        {`
          .su-header-global-top {
            background-color: #EB61A4; /* Màu hồng nhạt */
            padding: 0.5rem 0;
          }
          .swiper {
            width: 100%;
            height: 24px; /* Chiều cao cố định cho slider */
            overflow: hidden;
          }
          .one-grid-slider {
            width: 100%;
            max-width: 1200px;
            margin: 0 auto;
          }
          .swiper-slide {
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            height: 24px !important;
            text-align: center;
          }
          .discount {
            color: #fff;
            font-size: 13px;
            font-weight: 500;
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            height: 100%;
          }
          .mb0 {
            margin-bottom: 0;
          }
        `}
      </style>

      <div className="su-header-global-top">
        <div className="swiper one-grid-slider">
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              <div className="discount">
                Giảm giá 5% cho đơn hàng đầu tiên. Giao hàng toàn quốc.
              </div>
            </div>
            <div className="swiper-slide">
              <div className="discount">Giảm giá mùa hè lên đến 70%!</div>
            </div>
            <div className="swiper-slide">
              <div className="discount">Khuyến mãi đặc biệt Mỹ phẩm Mùa Xuân!</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeaderTop;
