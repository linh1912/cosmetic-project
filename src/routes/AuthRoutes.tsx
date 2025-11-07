// src/routes/AuthRoutes.tsx
import type { RouteObject } from "react-router-dom";
import AuthLayout from "../pages/auth/AuthLayout";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import SendOTP from "../pages/auth/SendOTP";
import VerifyOTP from "../pages/auth/VerifyOTP";
import ResetPasswordForm from "../pages/auth/ResetPasword";

const AuthRoutes: RouteObject[] = [
  {
    path: "/auth",
    element: <AuthLayout />, // ⚡ Bọc tất cả bằng layout này!
    children: [
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "sendOTP", element: <SendOTP /> },
      { path: "verifyOTP", element: <VerifyOTP /> },
      { path: "reset-password", element: <ResetPasswordForm /> },
    ],
  },
];

export default AuthRoutes;
