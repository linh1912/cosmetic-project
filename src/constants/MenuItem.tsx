// src/constants/menuItems.tsx
import {
  DashboardOutlined,
  UserOutlined,
  SettingOutlined,
  HomeOutlined,
  AppstoreOutlined,
  ShoppingOutlined,
} from "@ant-design/icons";
import type { MenuProps } from "antd";


export type MenuItem = Required<MenuProps>["items"][number];

// ==================== MENU ADMIN ==================== //
export const adminMenuItems: MenuItem[] = [
  {
    key: "dashboard",
    icon: <DashboardOutlined />,
    label: "Dashboard",
  },
  {
    key: "user-management",
    icon: <UserOutlined />,
    label: "Quản lý người dùng",
  },
  {
    key: "category-management",
    icon: <AppstoreOutlined />,
    label: "Quản lý danh mục",
  },
  {
    key: "product-management",
    icon: <ShoppingOutlined />,
    label: "Quản lý sản phẩm",
  },
  {
    key: "settings",
    icon: <SettingOutlined />,
    label: "Cài đặt",
  },
];

// ==================== MENU USER ==================== //
export const userMenuItems: MenuItem[] = [
  {
    key: "home",
    icon: <HomeOutlined />,
    label: "Trang chủ",
  },
  {
    key: "category",
    icon: <AppstoreOutlined />,
    label: "Danh mục sản phẩm",
  },
  {
    key: "product",
    icon: <ShoppingOutlined />,
    label: "Sản phẩm",
  },
  {
    key: "profile",
    icon: <UserOutlined />,
    label: "Thông tin cá nhân",
  },
  {
    key: "settings",
    icon: <SettingOutlined />,
    label: "Cài đặt",
  },
];
