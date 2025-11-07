import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "antd";
import HeaderTop from "./HeaderTop";
import SearchIcon from "../pages/components/SearchIcon";
import WishlistIcon from "../components/WishlistIcon";
import UserIcon from "../pages/components/UserIcon";
import CartIcon from "../pages/components/CartIcon";
import MegaMenu from "../pages/components/product/MegaNav";
import CartDrawer from "../pages/components/cart/CartDrawer";
import WishlistDrawer from "../components/WishlistDrawer";
import "../styles/Header.css";

const { Header: AntHeader } = Layout;

export interface MenuColumn {
  title: string;
  items: string[];
}

interface MenuItem {
  label: string;
  type: "link" | "dropdown";
  path?: string;
  image?: string;
  columns?: MenuColumn[];
}

/** GIỮ ĐÚNG CẤU TRÚC MEGAMENU ĐẦY ĐỦ */
const DEFAULT_MENU: MenuItem[] = [
  { label: "TRANG CHỦ", type: "link", path: "/user/homepage" },
  { label: "GIỚI THIỆU", type: "link", path: "/user/about" },

  // TRANG ĐIỂM
  {
    label: "TRANG ĐIỂM",
    type: "dropdown",
    image: "/images/home25/makeup.jpg",
    columns: [
      {
        title: "TRANG ĐIỂM MẶT",
        items: [
          "Cushion",
          "Kem Nền",
          "Phấn Phủ",
          "Che Khuyết Điểm",
          "Kem Lót",
          "Phấn Má Hồng",
          "Tạo Khối",
        ],
      },
      {
        title: "TRANG ĐIỂM MÔI",
        items: ["Son Thỏi", "Son Kem - Tint", "Son Dưỡng Môi", "Son Bóng"],
      },
      {
        title: "TRANG ĐIỂM MẮT",
        items: ["Phấn Mắt", "Mascara", "Kẻ Chân Mày", "Kẻ Mắt"],
      },
    ],
  },

  // DƯỠNG DA
  {
    label: "DƯỠNG DA",
    type: "dropdown",
    image: "/images/home25/skincare.jpg",
    columns: [
      {
        title: "DƯỠNG DA",
        items: [
          "Kem Dưỡng Da",
          "Serum",
          "Toner",
          "Sữa Dưỡng",
          "Bộ Dưỡng Chăm Sóc Da",
        ],
      },
      {
        title: "LÀM SẠCH",
        items: ["Sữa Rửa Mặt", "Tẩy Trang", "Tẩy Tế Bào Chết Da Mặt"],
      },
      {
        title: "MẶT NẠ",
        items: ["Mặt Nạ Giấy", "Mặt Nạ Mắt & Môi", "Mặt Nạ Ngủ"],
      },
    ],
  },

  // CHĂM SÓC CƠ THỂ
  {
    label: "CHĂM SÓC CƠ THỂ",
    type: "dropdown",
    image: "/images/home25/body.jpg",
    columns: [
      {
        title: "CHĂM SÓC TOÀN THÂN",
        items: [
          "Sữa tắm",
          "Dưỡng thể",
          "Tẩy tế bào chết cơ thể",
          "Kem dưỡng tay",
          "Lăn khử mùi",
        ],
      },
      {
        title: "CHĂM SÓC TÓC",
        items: [
          "Dầu gội",
          "Dầu xả",
          "Dưỡng tóc",
          "Nhuộm tóc",
          "Dụng cụ chăm sóc tóc",
        ],
      },
      {
        title: "NƯỚC HOA & KHÁC",
        items: ["Nước hoa", "Khẩu trang y tế", "Thực phẩm chức năng"],
      },
    ],
  },

  // CHĂM SÓC CÁ NHÂN
  {
    label: "CHĂM SÓC CÁ NHÂN",
    type: "dropdown",
    image: "/images/home25/personal-care.jpg",
    columns: [
      {
        title: "NƯỚC HOA",
        items: ["Nước hoa nữ", "Nước hoa nam", "Body Mist"],
      },
      {
        title: "CHĂM SÓC SỨC KHỎE",
        items: ["Khẩu trang y tế", "Thực phẩm chức năng"],
      },
      {
        title: "CHĂM SÓC RĂNG MIỆNG",
        items: ["Kem đánh răng", "Nước súc miệng", "Chỉ nha khoa"],
      },
    ],
  },

  { label: "LIÊN HỆ", type: "link", path: "/user/pages" },
];

const Header: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  return (
    <div className="sticky top-0 header-wrapper">
      <HeaderTop />

      <div className="header-container mx-12 my-3">
        <AntHeader className="main-header">
          {/* LOGO */}
          <div className="header-left">
            <img
              src="/images/home25/lani.png"
              alt="Lani Beauty Logo"
              className="logo-img"
            />
          </div>

          {/* MENU */}
          <div className="menu-wrapper">
            <nav className="menu-nav">
              {DEFAULT_MENU.map((menu, index) =>
                menu.type === "link" ? (
                  <Link key={index} to={menu.path!} className="menu-link-a">
                    {menu.label}
                  </Link>
                ) : (
                  <MegaMenu
                    key={menu.label}
                    label={menu.label}
                    columns={menu.columns || []}
                    imageSrc={menu.image}
                  />
                )
              )}
            </nav>
          </div>

          {/* ICONS */}
          <div className="header-icons">
            <button className="header-icon-btn">
              <SearchIcon />
            </button>
            <button
              className="header-icon-btn"
              onClick={() => setIsWishlistOpen(true)}
            >
              <WishlistIcon />
            </button>
            <button className="header-icon-btn">
              <UserIcon />
            </button>
            <button
              className="header-icon-btn"
              onClick={() => setIsCartOpen(true)}
            >
              <CartIcon />
            </button>
          </div>
        </AntHeader>
      </div>

      {/* DRAWERS */}
      <CartDrawer open={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WishlistDrawer
        open={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
      />
    </div>
  );
};

export default Header;
