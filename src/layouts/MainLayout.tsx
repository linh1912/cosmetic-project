import React, { useState } from "react";
import { MenuFoldOutlined, MenuUnfoldOutlined, UserOutlined, LogoutOutlined, SearchOutlined } from "@ant-design/icons";
import { Layout, Menu, Dropdown, Image, Button, theme, Input } from "antd";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import type { MenuProps } from "antd";
import { adminMenuItems, userMenuItems } from "../constants/MenuItem";

const { Header, Sider, Content } = Layout;

interface MainLayoutProps {
  basePath: "Admin" | "User";
}

const MainLayout: React.FC<MainLayoutProps> = ({ basePath }) => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const user = {
    fullName: basePath === "Admin" ? "Admin Demo" : "User Demo",
    avatar: "https://i.pravatar.cc/150?img=3",
  };

  const menuItems = basePath === "Admin" ? adminMenuItems : userMenuItems;

  const handleLogout = () => console.log("Đăng xuất (demo)");
  const handleProfile = () => navigate(`/${basePath.toLowerCase()}/profile`);

  const dropdownItems: MenuProps["items"] = [
    { key: "profile", label: "Trang cá nhân", icon: <UserOutlined />, onClick: handleProfile },
    { key: "logout", label: "Đăng xuất", icon: <LogoutOutlined />, danger: true, onClick: handleLogout },
  ];

  // ⬇️ Tính selectedKey để tô sáng Dashboard ở /admin
  const parts = location.pathname.split("/").filter(Boolean); // ["admin", ...]
  const base = basePath.toLowerCase(); // "admin" | "user"
  const isBaseRoot = parts.length === 1 && parts[0] === base;
  const selectedKey = isBaseRoot ? "dashboard" : (parts[1] || "");

  return (
    <Layout style={{ minHeight: "100vh", width: "100vw", overflow: "hidden" }}>
      <Sider trigger={null} collapsible collapsed={collapsed} width={230} style={{ background: "#001529", boxShadow: "2px 0 8px rgba(0,0,0,0.15)" }}>
        <div
          style={{
            height: 64, display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontSize: collapsed ? 18 : 22, fontWeight: 600, letterSpacing: 1,
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {collapsed ? "💄" : "Cosmetic Admin"}
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKey]}
          onClick={({ key }) => {
            if (key === "dashboard") navigate(`/${base}`);
            else navigate(`/${base}/${key}`);
          }}
          items={menuItems}
          style={{ paddingTop: 10 }}
        />
      </Sider>

      <Layout>
        <Header
          style={{
            padding: "0 24px", background: "#fff", display: "flex",
            alignItems: "center", justifyContent: "space-between", height: 64,
            boxShadow: "0 1px 4px rgba(0,0,0,0.08)", position: "sticky", top: 0, zIndex: 10, width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16, flex: 1 }}>
            <Button type="text" icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />} onClick={() => setCollapsed(!collapsed)} style={{ fontSize: 18 }} />
            <Input prefix={<SearchOutlined />} placeholder="Tìm kiếm..." style={{ width: "100%", maxWidth: 400, borderRadius: 8, background: "#f5f5f5" }} />
          </div>

          <Dropdown menu={{ items: dropdownItems }} placement="bottomRight">
            <Image src={user.avatar} alt="avatar" preview={false} style={{ width: 42, height: 42, borderRadius: "50%", objectFit: "cover", cursor: "pointer", border: "2px solid #eee", marginLeft: "auto" }} />
          </Dropdown>
        </Header>

        <Content
          style={{
            margin: "16px 24px",
            padding: 24,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
            minHeight: "calc(100vh - 96px)",
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
