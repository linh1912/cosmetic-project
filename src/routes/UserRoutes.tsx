import type { RouteObject } from "react-router-dom";
import UserLayout from "../layouts/UserLayout";
import HomePage from "../pages/user/HomePage";
import AboutPage from "../pages/user/AboutPage";
import ContactPage from "../pages/user/ContactPage";
import ProductListingPage from "../layouts/ProductListingLayout";
import ProductDetail from "../pages/user/ProductDetail";
import CheckoutPage from "../pages/user/CheckoutPage"; 

const userRoutes: RouteObject[] = [
  {
    path: "/user",
    element: <UserLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "homepage", element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "pages", element: <ContactPage /> },
      { path: "categories/:parentId", element: <ProductListingPage /> },
      { path: "collection/:childId", element: <ProductListingPage /> },
      { path: "subcategory/:subId", element: <ProductListingPage /> },
      { path: "product/:id", element: <ProductDetail /> },
      { path: "checkout", element: <CheckoutPage /> }, 
    ],
  },
];

export default userRoutes;
