import React, { Component } from "react";
import Home from "../../module/home";
import { createBrowserRouter, RouterProvider } from "react-router";
import Login from "../../module/login";
import Products from "../../module/products";
import Header from "../header";
import DefultLayout from "../DefultLayout";
import RegisterPage from "../../module/registerPage";
import BuyNow from "../buyNow";
import Payment from "../../module/payment";
import AddToCart from "../../module/addToCart";

function Routing() {
  let router = createBrowserRouter([
    {
      path: "/",
      Component: DefultLayout,
      children: [
        { path: "/", Component: Home },
        { path: "/Login", Component: Login },
        { path: "/Products", Component: Products },
      { path: "/products/:id", Component: BuyNow },
        { path: "/Header", Component: Header },
        { path: "/RegisterPage",Component: RegisterPage},
        { path: "/Payment",Component: Payment},
        { path: "/AddToCart",Component: AddToCart},

      
      ],
    },
  ]);
  return <RouterProvider router={router} />;
}

export default Routing;
