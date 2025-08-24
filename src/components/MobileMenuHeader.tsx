"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { message } from "antd";
import {
  decrementQuantity,
  incrementQuantity,
  incrementQuantityByInput,
} from "@/redux/slice/cartSlice";
import "./style.css";

const MobileMenuHeader = () => {
  const { cart, total } = useSelector((state: RootState) => state.cart);

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortOption, setSortOption] = useState("Default Sorting");
  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = useState(1);
  return (
    <header className="mobile_device_header d-md-none">
      <nav className="d-flex align-items-center justify-content-between px-4">
        {/* Hamburger Menu Toggle */}
        <div
          role="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#hambar_menu"
          aria-controls="hambar_menu"
        >
          <i className="fa-solid fa-bars"></i>
        </div>
        {/* Home Icon */}
        <Link href="/">
          <i className="fa-solid fa-house"></i>
        </Link>
        {/* Cart Icon */}
        <div
          role="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#hambar_menu_cart"
          aria-controls="hambar_menu"
          className="position-relative"
        >
          <i className="fa-solid fa-cart-shopping"></i>
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill cm_bg">
            {cart?.length || 0}
          </span>
        </div>
      </nav>

      {/* Hamburger Offcanvas */}
      <div className="offcanvas offcanvas-end" id="hambar_menu">
        <div className="offcanvas-header">
          <button
            type="button"
            className="btn-close text-reset"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <div className="ofCan_menu_wraper">
            {[
              ["/", "Home"],
              ["/shop", "Shop"],
              ["/blog", "Blog"],
              ["/aboutus", "About us"],
              ["/contact", "Contacts"],
              ["/login", "Sign up"],
            ].map(([href, text], i) => (
              <div className="ofCan_link" key={i}>
                <Link href={href}>{text}</Link>
              </div>
            ))}
          </div>

          <div className="social_link_wraper">
            <span>
              <i className="fa-brands fa-facebook"></i>
            </span>
            <span>
              <i className="fa-brands fa-twitter"></i>
            </span>
            <span>
              <i className="fa-brands fa-instagram"></i>
            </span>
            <span>
              <i className="fa-brands fa-linkedin"></i>
            </span>
          </div>
        </div>
      </div>
      {/* Hamburger Offcanvas  for cart*/}
      <div className="offcanvas offcanvas-end" id="hambar_menu_cart">
        <div className="offcanvas-header">
          <button
            type="button"
            className="btn-close text-reset"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
    <div className="cart_section py-4">
  <div className="container">
    <div className="row row-cols-1 row-cols-md-2 g-4">
      {/* Left Column - Cart Items */}
      <div className="col-md-8">
        <div className="cm_box  p-3">
          <h5 className="mb-3">Your Cart</h5>

          {cart?.map((item: any, index: any) => (
            <div
              key={index}
              className="d-flex flex-md-row align-items-center border-bottom py-3 gap-3"
            >
            

              <a href="productDetails.html">
                <img
                  src={item?.images[0]?.url}
                  alt="Product"
                  style={{ maxWidth: "100px", height: "120px" }}
                  className="img-fluid"
                />
              </a>

              <div className="flex-grow-1">
                <h6 style={{ fontSize: "14px" }} className="mb-1">
                  <a href="productDetails.html">{item?.name}</a>
                </h6>
                <p className="mb-1">Unit Price: $ {item?.salePrice}</p>

                <div style={{border:"1px solid gray",width:"100px"}} className="d-flex align-items-center gap-2 justify-content-between px-2">
               
                  <div
                    onClick={() => dispatch(decrementQuantity({ index }))}
                
                    role="button"
                  >
                    -
                  </div>
                  {1}
                  <div
                    onClick={() => dispatch(incrementQuantity({ index }))}
                 
                    role="button"
                  >
                    +
                  </div>
                </div>

                <p className="mt-2 mb-0">
                  Subtotal: <strong>$ {item?.quantity * item?.salePrice}</strong>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column - Summary */}
      <div className="col-md-4">
        <div className="cm_box p-3 h-100 d-flex flex-column justify-content-between">
          <div>
            <h5>Order Summary</h5>
            <p className="sub_total mb-3">
              Subtotal ({cart?.length} items):{" "}
              <strong className="cm_color">${total}</strong>
            </p>
          </div>
          <Link href="/checkout">
            <button className="checkout_btn btn btn-primary w-100 mt-auto">
              Proceed to Checkout
            </button>
          </Link>
        </div>
      </div>
    </div>
  </div>
</div>


          <div className="social_link_wraper">
            <span>
              <i className="fa-brands fa-facebook"></i>
            </span>
            <span>
              <i className="fa-brands fa-twitter"></i>
            </span>
            <span>
              <i className="fa-brands fa-instagram"></i>
            </span>
            <span>
              <i className="fa-brands fa-linkedin"></i>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default MobileMenuHeader;
