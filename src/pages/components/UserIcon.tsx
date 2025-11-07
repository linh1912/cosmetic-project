import React from "react";
import { UserOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";

const UserIcon: React.FC = () => {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate("/auth/login"); // ✅ điều hướng tới trang đăng nhập
  };

  return (
    <Button
      type="text"
      icon={<UserOutlined className="text-black text-lg" />}
      onClick={handleLoginClick}
      className="hover:text-pink-500 transition-all"
    />
  );
};

export default UserIcon;
