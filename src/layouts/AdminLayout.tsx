import React, { useEffect, useState } from "react";
import { Layout } from "antd";
import { Outlet, useNavigate } from "react-router-dom";
import AdminHeader, { type AdminUser } from "../pages/components/admin/AdminHeader";
import AdminSidebar from "../pages/components/admin/AdminSidebar";
import "../../public/css/admin.css";

const { Content } = Layout;

const AdminLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [notifCount, setNotifCount] = useState(0);
  const navigate = useNavigate();

  // ✅ Kiểm tra đăng nhập một lần khi mount
  // Trong useEffect mount:
useEffect(() => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  if (!isLoggedIn) {
    navigate("/admin", { replace: true });
    return;
  }
  const saved = localStorage.getItem("adminInfo");
  if (saved) {
    const u = JSON.parse(saved); // { fullName, email, password, avatar }
    setUser({
      fullName: u.fullName || "Admin",
      email: u.email || "admin@gmail.com",
      avatarUrl: u.avatar || "",        // ✅ map sang avatarUrl cho Header
    });
  } else {
    setUser({ fullName: "Admin", email: "admin@gmail.com", avatarUrl: "" });
  }
  setNotifCount(2);

  // ✅ Lắng nghe Profile dispatch event để cập nhật header ngay
  const onChanged = () => {
    const data = localStorage.getItem("adminInfo");
    if (data) {
      const u2 = JSON.parse(data);
      setUser({
        fullName: u2.fullName || "Admin",
        email: u2.email || "admin@gmail.com",
        avatarUrl: u2.avatar || "",
      });
    }
  };
  window.addEventListener("adminInfoChanged", onChanged);
  return () => window.removeEventListener("adminInfoChanged", onChanged);
}, [navigate]);

  return (
    <Layout className="admin-shell" style={{ background: "#f5f6fa" }}>
      {/* Sidebar trái */}
      <AdminSidebar collapsed={collapsed} />

      {/* Phần phải: Header + Content */}
      <Layout
        style={{
          marginLeft: collapsed ? 80 : 240,
          transition: "margin-left .2s ease",
          minHeight: "100vh",
          background: "transparent",
        }}
      >
        {/* ✅ Header luôn nổi trên nội dung, không bị che */}
        <div style={{ position: "sticky", top: 0, zIndex: 1000 }}>
          <AdminHeader
            collapsed={collapsed}
            onToggle={() => setCollapsed((v) => !v)}
            user={user}
            notificationCount={notifCount}
            onOpenProfile={() => navigate("/admin/profile")}
            onLogout={() => {
              localStorage.removeItem("isLoggedIn");
              navigate("/admin");
            }}
          />
        </div>

        {/* ✅ Chừa khoảng phía trên để không đè vào header sticky */}
        <Content className="admin-content" style={{ padding: 24, paddingTop: 16 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
