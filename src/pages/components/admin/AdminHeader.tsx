// src/components/admin/AdminHeader.tsx
import React from "react";
import { Layout, Dropdown, Avatar, Button, Badge, Tooltip, Space } from "antd";
import {
  BellOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  FullscreenOutlined,
  LogoutOutlined,
  UserOutlined,
} from "@ant-design/icons";

const { Header } = Layout;

export type AdminUser = {
  fullName: string;
  email: string;
  avatarUrl?: string; // ✅ sẽ nhận base64 từ localStorage.adminInfo.avatar
};

type Props = {
  collapsed: boolean;
  onToggle: () => void;
  user: AdminUser | null;
  notificationCount?: number;
  onLogout?: () => void;
  onOpenProfile?: () => void;
  onFullscreenToggle?: () => void;
};

const AdminHeader: React.FC<Props> = ({
  collapsed,
  onToggle,
  user,
  notificationCount = 0,
  onLogout,
  onOpenProfile,
  onFullscreenToggle,
}) => {
  const menuItems = {
    items: [
      {
        key: "profile",
        icon: <UserOutlined />,
        label: "Trang cá nhân",
        onClick: onOpenProfile,
      },
      { type: "divider" as const },
      {
        key: "logout",
        icon: <LogoutOutlined />,
        danger: true,
        label: "Đăng xuất",
        onClick: onLogout,
      },
    ],
  };

  const avatarNode = user?.avatarUrl ? (
    <Avatar
      size={42}
      src={user.avatarUrl}
      style={{ border: "2px solid #1890ff", boxShadow: "0 2px 8px rgba(24,144,255,0.2)" }}
    />
  ) : (
    <Avatar
      size={42}
      icon={<UserOutlined />}
      style={{ background: "#eb61a4", border: "2px solid #1890ff", boxShadow: "0 2px 8px rgba(24,144,255,0.2)" }}
    />
  );

  return (
    <Header
      style={{
        padding: "0 24px",
        background: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        position: "sticky",
        top: 0,
        zIndex: 999,
        height: 64,
      }}
    >
      {/* Left side */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={onToggle}
          style={{
            fontSize: 18,
            width: 48,
            height: 48,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        />
      </div>

      {/* Right side */}
      <Space size={16}>
        <Tooltip title="Toàn màn hình" placement="bottom">
          <Button
            type="text"
            icon={<FullscreenOutlined style={{ fontSize: 18 }} />}
            onClick={onFullscreenToggle}
            style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center" }}
          />
        </Tooltip>

        <Tooltip title="Thông báo" placement="bottom">
          <Badge count={notificationCount} size="small" offset={[-5, 5]}>
            <Button
              type="text"
              icon={<BellOutlined style={{ fontSize: 18 }} />}
              style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center" }}
            />
          </Badge>
        </Tooltip>

        <Dropdown menu={menuItems} placement="bottomRight" trigger={["click"]} arrow>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              cursor: "pointer",
              padding: "4px 8px",
              borderRadius: 8,
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#f5f5f5";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            {avatarNode}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
              <span style={{ fontWeight: 600, fontSize: 14, color: "#262626", lineHeight: 1.2 }}>
                {user?.fullName || "Admin"}
              </span>
              <span style={{ fontSize: 12, color: "#8c8c8c", lineHeight: 1.2 }}>
                {user?.email || "admin@gmail.com"}
              </span>
            </div>
          </div>
        </Dropdown>
      </Space>
    </Header>
  );
};

export default AdminHeader;
