import React, { useEffect, useState } from "react";
import { Layout } from "antd";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const { Content } = Layout;

const UserLayout: React.FC = () => {
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 150) {
        setShowHeader(false); // cuộn xuống -> ẩn header
      } else {
        setShowHeader(true); // cuộn lên -> hiện lại header
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <Layout
      style={{
        width: "100vw",
        margin: 0,
        padding: 0,
        background: "#fff",
        overflowX: "hidden",
      }}
    >
      {/* HEADER (fixed) */}
      <div className={`custom-header ${showHeader ? "visible" : "hidden"}`}>
        <Header />
      </div>

      {/* MAIN CONTENT */}
      <Content
        style={{
          width: "100%",
          margin: 0,
          padding: 0,
          background: "#fff",
          overflow: "visible",
        }}
      >
        <div className="main-container">
          <Outlet />
        </div>
      </Content>

      <Footer />

      {/* CSS nội bộ */}
      <style>{`
        :root {
          /* chỉnh đúng theo chiều cao header thực tế của bạn */
          --header-height: 110px;
        }

        html, body, #root {
          width: 100%;
          height: auto;
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }

        /* Header cố định */
        .custom-header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 9999;
          transition: transform 0.4s ease, opacity 0.4s ease;
        }
        .custom-header.visible {
          transform: translateY(0);
          opacity: 1;
        }
        .custom-header.hidden {
          transform: translateY(-100%);
          opacity: 0;
        }

        /* Chừa chỗ cho header để content không bị trùm */
        .ant-layout-content {
          padding-top: var(--header-height);
        }

        /* Canh giữa nội dung trang – cách 2 bên ~ 1cm */
        .main-container {
          max-width: 1800px;
          margin: 0 auto;
          padding: 0 16px;  /* GIẢM từ 50px xuống 16px */
          box-sizing: border-box;
        }

        @media (max-width: 991px) {
          .ant-layout-content { padding-top: 90px; }
          .main-container { padding: 0 12px; }
        }
      `}</style>
    </Layout>
  );
};

export default UserLayout;
