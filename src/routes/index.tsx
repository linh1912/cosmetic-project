// src/routes/index.tsx
import React from "react";
import { useRoutes, Navigate } from "react-router-dom";
import AdminRoutes from "./AdminRoutes";
import UserRoutes from "./UserRoutes";
import AuthRoutes from "./AuthRoutes";

export default function AppRouter() {
  const routes = useRoutes([
    // 👉 Khi vào trang gốc, tự chuyển sang user homepage
    { path: "/", element: <Navigate to="/user/homepage" replace /> },

    // 👉 Gộp các route con
    ...UserRoutes,
    ...AdminRoutes,
    ...AuthRoutes,

    // 👉 Nếu nhập sai đường dẫn, vẫn quay lại user homepage
    { path: "*", element: <Navigate to="/user/homepage" replace /> },
  ]);

  return routes;
}
