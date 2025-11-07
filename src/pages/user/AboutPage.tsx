import React from "react";
import AboutSection from "../components/aboutpage/AboutSection";
import CtaSection from "../components/aboutpage/CtaSection";
import TestimonialSection from "../components/aboutpage/TestimonialSection";

const AboutPage: React.FC = () => {
  return (
    <>
      <div className="about-page">
        <AboutSection />
      </div>
      <div className="cta-section">
        <CtaSection />
      </div>
      TestimonialSection
      <div className="cta-TestimonialSection">
        <TestimonialSection />
      </div>
    </>
  );
};

export default AboutPage;
