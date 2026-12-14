import React from "react";
import { NavLink } from "react-router";

function Header() {
  return (
    <>
      <div className="bg-black text-white ">
        <div className="text-center text-[25px] font-bold pt-3 ">
          <h1>E commerce web</h1>
        </div>
        <div className="flex justify-between mx-10 py-3">
          <div></div>
          <div className="flex flex-wrap gap-10 ">
            <NavLink to={"/"}>home</NavLink>
            <NavLink to={"/Login"}>Login</NavLink>
            <NavLink to={"/RegisterPage"}>Register</NavLink>
          </div>
          <div className="">
            <NavLink to={"/AddToCart"}>cart</NavLink>
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
