import React, { useEffect, useRef } from "react";
import BannerSection from "../components/BannerSection";
import LovelyProductSection from "../components/LovelyProductSection";
import AboutSection from "../components/AboutSection";
import LargeProductSection from "../components/LargeProductSection";
import BestSellers from "../components/BestSellers";
import BrandsSlider from "../components/BrandsSlider";
import TestimonialSection from "../components/TestimonialSection";
import FeaturesSection from "../components/FeaturesSection"
import FourImagesRow from"../components/FourImagesRow"

const HomePage: React.FC = () => {
  const lastScrollTop = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector("header");
      const currentScroll = window.scrollY;

      if (currentScroll > lastScrollTop.current && currentScroll > 100) {
        header?.classList.add("hidden-header");
      } else {
        header?.classList.remove("hidden-header");
      }

      lastScrollTop.current = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="home-page">
      {/* Banner full screen */}
      <section className="home-banner">
        <BannerSection />
      </section>
      <section className="home-best-sellers">
        <BestSellers />
      </section>
      <section className="home-brands">
          <BrandsSlider />
      </section>
     

      {/* Lovely products section */}
      <section className="home-lovely-products">
        <LovelyProductSection />
      </section>

      {/* About section */}
      <section className="home-about">
        <AboutSection />
      </section>

      {/* Large product section */}
      <section className="home-large-product">
        <LargeProductSection />
      </section>
      <section className="Testimonial-Section">
          <TestimonialSection />
      </section>
       <section className="Four-ImagesRow">
          <FourImagesRow />
      </section>
      <section className="Section-Section">
          <FeaturesSection />
      </section>

      <style>
        {`
          /* Header hide on scroll */
          header {
            transition: transform 0.4s ease, opacity 0.4s ease;
            z-index: 1000;
          }
          .hidden-header {
            transform: translateY(-100%);
            opacity: 0;
          }

          /* General */
          .home-page {
            width: 100%;
            overflow-x: hidden;
            background-color: #fff;
          }

          /* Banner */
          .home-banner {
            position: relative;
            width: 100%;
            height: 100vh;
            min-height: 850px;
            overflow: hidden;
          }

          /* Sections spacing */
          .home-lovely-products {
            margin-top: -40px;
            padding-top: 0;
            padding-bottom: 40px;
            background: #fff;
            z-index: 5;
          }
          .home-about {
            margin-top: -150px;
            padding-top: 0;
            padding-bottom: 40px;
          }
          .home-large-product {
            margin-top: -100px;
            padding-top: 15px;
            padding-bottom: 40px;
          }
          .home-best-sellers {
            margin-top: -160px;
            padding-top: 15px;
            padding-bottom: 60px;
          }

          /* Smooth scroll */
          html {
            scroll-behavior: smooth;
          }

          /* Responsive */
          @media (max-width: 991px) {
            .home-banner { height: 90vh; min-height: 700px; }
            .home-lovely-products { margin-top: -25px; padding-bottom: 30px; }
            .home-about { margin-top: -15px; padding: 20px 0; }
            .home-large-product { margin-top: -10px; padding: 20px 0; }
            .home-best-sellers { margin-top: -10px; padding: 20px 0; }
          }

          @media (max-width: 767px) {
            .home-banner { height: 80vh; min-height: 550px; }
            .home-lovely-products { margin-top: -15px; padding-bottom: 20px; }
            .home-about, 
            .home-large-product, 
            .home-best-sellers { margin-top: 0; padding: 15px 0; }
          }
        `}
      </style>
    </div>
  );
};

export default HomePage;
