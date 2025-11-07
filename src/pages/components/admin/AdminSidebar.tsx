import React from "react";
import { Layout, Menu } from "antd";
import {
  DashboardOutlined,
  AppstoreOutlined,
  TagsOutlined,
  ShoppingCartOutlined,
  UserOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";

const { Sider } = Layout;

type Props = { collapsed: boolean };

const AdminSidebar: React.FC<Props> = ({ collapsed }) => {
  const navigate = useNavigate();
  const segs = useLocation().pathname.split("/").filter(Boolean);
  // URL dạng /admin/<key>  => segs[0] = "admin", segs[1] = key
  const selectedKey = segs[1] ?? "dashboard";

  const items = [
    { key: "dashboard",  icon: <DashboardOutlined />,    label: "Dashboard" },
    { key: "categories", icon: <TagsOutlined />,         label: "Quản lý danh mục" },
    { key: "products",   icon: <AppstoreOutlined />,     label: "Quản lý sản phẩm" },
    { key: "customers",  icon: <UserOutlined />,         label: "Quản lý khách hàng" },
    { key: "orders",     icon: <ShoppingCartOutlined />, label: "Quản lý đơn hàng" },
    { key: "banners",    icon: <ShoppingCartOutlined />, label: "Quản lý banner" },
    { key: "promotions", icon: <ShoppingCartOutlined />, label: "Quản lý khuyến mãi" },
    // Chưa có route settings -> tạm disable để tránh 404
    { key: "settings",   icon: <SettingOutlined />,      label: "Cài đặt", disabled: true },
  ];

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      width={240}
      className="admin-sider"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        height: "100vh",
        background: "#021a2a",
        boxShadow: "2px 0 8px rgba(0,0,0,0.15)",
        zIndex: 1000,
        overflowY: "auto",
        overflowX: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* LOGO */}
      <div className="admin-sider__logo">
        {!collapsed && (
          <span style={{ marginLeft: 18, color: "#50b2c6ff", fontSize: 28 }}>
            Lani Admin
          </span>
        )}
      </div>

      {/* MENU */}
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[selectedKey]}
        items={items}
        onClick={({ key }) => {
          const target =
            key === "dashboard" ? "/admin/dashboard" : `/admin/${key}`;
          navigate(target);
        }}
        className="admin-sider__menu"
      />

      <style>{`
        .admin-sider { overscroll-behavior: contain; }
        .admin-sider__logo{
          height:64px; display:flex; align-items:center; gap:12px; padding:0 16px;
          color:#fff; border-bottom:1px solid rgba(130, 17, 99, 0.12); font-weight:700;
          font-size: ${collapsed ? 18 : 20}px; flex-shrink:0; padding: 20px; margin-top:20px;
        }
        .admin-sider__menu{ background: transparent !important; padding: 20px 0 24px; }
        .admin-sider__menu .ant-menu-item{
          height:48px; line-height:48px; border-radius:10px; margin: 6px 12px;
          display:flex; align-items:center; gap:10px;
        }
        .admin-sider__menu .ant-menu-item .anticon{ font-size:18px; }
        .admin-sider__menu .ant-menu-item:hover{ background:#0b2a3c !important; }
        .admin-sider__menu .ant-menu-item-selected{
          background:#0f3550 !important; position:relative;
        }
        .admin-sider__menu .ant-menu-item-selected::before{
          content:""; position:absolute; left:0; top:8px; bottom:8px; width:3px;
          background:#eb61a4; border-radius:2px;
        }
        .admin-sider, .admin-sider *{ max-width: 100%; }
        .admin-sider::-webkit-scrollbar{ width:6px; }
        .admin-sider::-webkit-scrollbar-thumb{ background:rgba(255,255,255,.15); border-radius:4px; }
        .admin-sider::-webkit-scrollbar-track{ background:transparent; }
      `}</style>
    </Sider>
  );
};

export default AdminSidebar;
