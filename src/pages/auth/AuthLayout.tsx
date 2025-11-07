import React, { useEffect, useState } from "react";
import { Layout } from "antd";
import { Outlet } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const { Content } = Layout;

const AuthLayout: React.FC = () => {
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Ẩn header khi cuộn xuống (giống UserLayout)
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 150) {
        setShowHeader(false);
      } else {
        setShowHeader(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <Layout
      style={{
        width: "100vw",
        margin: 0,
        padding: 0,
        background: "#fff0f5", // pastel hồng nhẹ
        overflowX: "hidden",
      }}
    >
      {/* HEADER */}
      <div className={`custom-header ${showHeader ? "visible" : "hidden"}`}>
        <Header />
      </div>

      {/* NỘI DUNG CHÍNH */}
      <Content
        style={{
          width: "100%",
          margin: 0,
          padding: 0,
          background: "#fff0f5",
          overflow: "visible",
        }}
      >
        <div className="auth-main-container">
          <Outlet />
        </div>
      </Content>

      {/* FOOTER */}
      <Footer />

      {/* CSS nội bộ */}
      <style>{`
        html, body, #root {
          width: 100%;
          height: auto;
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }

        /* ==== HEADER EFFECT ==== */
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

        /* ==== PHẦN CHÍNH ==== */
        .ant-layout-content {
          padding-top: 120px; /* chừa khoảng cho header */
          display: flex;
          justify-content: center;
          align-items: flex-start;
          min-height: calc(100vh - 200px); /* trừ header + footer */
        }

        .auth-main-container {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          padding-top: 60px; /* cách header khoảng 4cm */
          padding-bottom: 60px;
          box-sizing: border-box;
        }

        /* Form nằm giữa màn hình */
        .auth-form {
          width: 420px;
          background: #fff;
          padding: 50px 40px;
          border-radius: 20px;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(235, 97, 164, 0.2);
          animation: fadeIn 0.4s ease;
        }

        .form-title {
          font-size: 26px;
          font-weight: 600;
          color: #eb61a4;
          text-align: center;
          margin-bottom: 30px;
        }

        .form-label {
          font-weight: 500;
          color: #000;
        }

        .form-input {
          border-radius: 10px !important;
          padding: 10px 14px;
          border: 1px solid rgba(0, 0, 0, 0.15);
        }

        .form-input:hover {
          border-color: #eb61a4;
        }

        .form-button {
          background-color: #eb61a4 !important;
          border: none;
          border-radius: 10px;
          height: 42px;
          font-size: 16px;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .form-button:hover {
          background-color: #d95093 !important;
          transform: translateY(-2px);
        }

        .form-link {
          color: #000;
          text-decoration: none;
          cursor: pointer;
          transition: color 0.3s ease;
        }

        .form-link:hover {
          color: #eb61a4;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 991px) {
          .ant-layout-content {
            padding-top: 90px;
          }
          .auth-form {
            width: 90%;
            padding: 35px 25px;
          }
          .auth-main-container {
            padding-top: 40px;
            padding-bottom: 40px;
          }
        }
      `}</style>
    </Layout>
  );
};

export default AuthLayout;
