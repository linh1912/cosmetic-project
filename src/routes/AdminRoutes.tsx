import React from "react";
import type { RouteObject } from "react-router-dom";

import AdminLayout from "../layouts/AdminLayout";
import AdminLoginPage from "../pages/admin/AdminLoginPage";
import Dashboard from "../pages/admin/Dashboard";
import ProfileAdmin from "../pages/admin/profileadmin";

import ProductManagement from "../pages/admin/product/ProductManagement";
import ProductCreate from "../pages/admin/product/ProductCreate";
import ProductEdit from "../pages/admin/product/ProductEdit";

import CategoryManagement from "../pages/admin/categories/CategoryManagement";
import CategoryCreate from "../pages/admin/categories/CategoryCreate";
import CategoryEdit from "../pages/admin/categories/CategoryEdit";

import CustomerManagement from "../pages/admin/customers/CustomerManagement";
import CustomerCreate from "../pages/admin/customers/CustomerCreate";
import CustomerEdit from "../pages/admin/customers/CustomerEdit";

import OrderManagement from "../pages/admin/orders/OrderManagement";
import OrderDetail from "../pages/admin/orders/OrderDetail";
import OrderUpdate from "../pages/admin/orders/OrderUpdate";

import PromotionManagement from "../pages/admin/promotions/PromotionManagement";
import PromotionCreate from "../pages/admin/promotions/PromotionCreate";
import PromotionEdit from "../pages/admin/promotions/PromotionEdit";

import BannerManagement from "../pages/admin/banners/BannerManagement";
import BannerCreate from "../pages/admin/banners/BannerCreate";
import BannerEdit from "../pages/admin/banners/BannerEdit";

const AdminRoutes: RouteObject[] = [
  {
    path: "/admin",
    children: [
      // /admin -> Login
      { index: true, element: <AdminLoginPage /> },

      // /admin/... -> Khu vực quản trị (đã đăng nhập)
      {
        path: "",
        element: <AdminLayout />,
        children: [
          { path: "dashboard", element: <Dashboard /> },
          { path: "profile", element: <ProfileAdmin /> }, 
          { path: "products", element: <ProductManagement /> },
          { path: "products/create", element: <ProductCreate /> },
          { path: "products/:id/edit", element: <ProductEdit /> },
          { path: "categories", element: <CategoryManagement /> },
          { path: "categories/create", element: <CategoryCreate /> },
          { path: "categories/:id/edit", element: <CategoryEdit /> },
          { path: "customers", element: <CustomerManagement /> },
          { path: "customers/create", element: <CustomerCreate /> },
          { path: "customers/:id/edit", element: <CustomerEdit /> },
          { path: "orders", element: <OrderManagement /> },
          { path: "orders/:id", element: <OrderDetail /> },
          { path: "orders/:id/edit", element: <OrderUpdate /> },
          { path: "promotions", element: <PromotionManagement /> },
          { path: "promotions/create", element: <PromotionCreate /> },
          { path: "promotions/:id/edit", element: <PromotionEdit /> },
          { path: "banners", element: <BannerManagement /> },
          { path: "banners/create", element: <BannerCreate /> },
          { path: "banners/:id/edit", element: <BannerEdit /> },
        ],
      },
    ],
  },
];

export default AdminRoutes;
