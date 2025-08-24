/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import Link from "next/link"; // if you're using Next.js, else use <a>
import Image from "next/image"; // only if you're using Next.js and want optimized images
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { usePathname, useRouter } from "next/navigation";
import { useGetCategoriesQuery } from "@/redux/api/categoryApi";
import { Select } from "antd";

const { Option } = Select;
const Header = () => {
  const router=useRouter()
  const pathName = usePathname();
  const { cart, total } = useSelector((state: RootState) => state.cart);
  const { data, isLoading } = useGetCategoriesQuery({
    limit: 100,
    page: 1,
  });
  if (isLoading) return;
  return (
    <header>
      {/* Top Navbar */}
      <nav
        style={{ minHeight: "70px" }}
        className="navbar navbar-expand-lg text-black amazon_navbar"
      >
        <div className="container-fluid h-100">
          <div className="d-flex align-items-center me-2 h-100">
            <Link href="/">
              <img
                src="https://img.freepik.com/free-vector/bird-colorful-logo-gradient-vector_343694-1365.jpg?semt=ais_hybrid&w=740"
                alt="Logo"
                className="navbar-brand navbar_cm_logo"
              />
            </Link>
          </div>

          <button
            className="navbar-toggler cm_navbar_toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <img
              className="cm_hambar_menu"
              height="20"
              src="/img/menu.png"
              alt="Menu"
            />
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <div className="w-100 d-lg-flex align-items-center">
              {/* Search Bar */}
              <form
                style={{ flex: 1 }}
                className="d-flex flex-1 mx-lg-5 my-2 my-lg-0"
                role="search"
              >
                <input
                  className="form-control search_bar"
                  placeholder="Search for your items's"
                  style={{ borderRadius: 0 }}
                />
                <Select
                  placeholder="All Categories"
                  className="custom_ant_select"
                  style={{ minWidth: 150, fontSize: 12, height: "100%" ,borderRadius:"0"}}
                  suffixIcon={<i className="ri-arrow-down-s-fill"></i>}
                >
                  {data?.data?.map((item: any, index: any) => (
                    <Option key={index} value={item?.label}>
                      {item?.label}
                    </Option>
                  ))}
                </Select>

                <div
                  className="cm_bg"
                  style={{ borderRadius: "0px 5px 5px 0" }}
                >
                  <button
                    type="button"
                    className="btn px-4"
                    style={{
                      borderRadius: "0px 5px 5px 0",
                      border: "none",
                      fontSize: "12px",
                      height: "100%",
                    }}
                  >
                    <i className="fa-solid fa-magnifying-glass text-white"></i>
                  </button>
                </div>
              </form>

              {/* Right Icons */}
              <ul className="navbar-nav d-none d-lg-flex flex-row me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <Link href="/login" className="icon_with_content">
                    <i className="fa-regular fa-user"></i>
                    <p style={{ color: "#0269CE", fontWeight: 500 }}>Sign In</p>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>

      {/* Sub Menu */}
      <div className="navbar d-none d-md-block navbar-expand-lg text-black sub_menu">
        <div className="container-fluid">
          <div className="dropdown">
            <button
              style={{ color: "white" }}
              type="button"
              className="btn py-3 dropdown-toggle fs-6 px-5 all_department_select text-uppercase"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              data-bs-auto-close="outside"
            >
              All Categories
            </button>
            <ul className="dropdown-menu dropdown-menu-lg-start w-100">
              {data?.data.map((item: any, idx: any) => (
                <li onClick={()=>router.push(`/shop?category=${item?.id}`)} className="sub_link mb-3" key={idx}>
                  <span className="dropdown-item d-flex justify-content-between shop-details-content">
                    {item?.label}
                    <span className="stock-info span">
                      {item?.products?.length || 0}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#submenu"
            aria-controls="submenu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="submenu">
            <div className="w-100 d-lg-flex align-items-center justify-content-end">
              <ul className="navbar-nav ms-auto mb-2 sub_menu_wraper mb-lg-0">
                {[
                  { label: "Home", href: "/", active: true },
                  { label: "About Us", href: "/aboutus" },
                  { label: "Blog", href: "/blog" },
                  { label: "Shop", href: "/shop" },
                  { label: "Contacts", href: "/contact" },
                ].map(({ label, href, active }, index) => (
                  <li className="nav-item" key={index}>
                    <Link
                      className={pathName === href ? "active" : ""}
                      href={href}
                    >
                      {label}
                    </Link>
                  </li>
                ))}

                {/* Cart */}
                <li className="nav-item me-5 ms-3">
                  <div className="cart_icon_hover position-relative">
                    <i
                      className="fa-solid fa-cart-shopping"
                      style={{
                        color: "#EE611C",
                        fontSize: 24,
                        cursor: "pointer",
                      }}
                    ></i>
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                      {cart?.length || 0}
                    </span>
                    <div className="cart_icon_hover_container">
                      <div className="cart_item_wraper p-4">
                        {cart?.map((item: any, i: any) => (
                          <div className="cart_icon_hover_card" key={i}>
                            <div className="d-flex gap-2">
                              <img src={item?.images[0]?.url} alt="" />
                              <div className="cart_icon_hover_card_body">
                                <h2>{item?.name}</h2>
                                <p>
                                  ${item?.salePrice}
                                  <del>${item?.purchasePrice}</del>
                                </p>
                              </div>
                            </div>
                            <i className="fa fa-trash"></i>
                          </div>
                        ))} 
                        <div className="cm_divider"></div>
                        <div className="cart_hover_price_total">
                          <span>Total</span>
                          <span>${total}</span>
                        </div>
                        <Link href="/checkout">
                          <button className="checkout_btn text-uppercase">
                            Checkout
                          </button>
                        </Link>
                        <Link href="/cart">
                          <button className="shippingCart_btn text-uppercase">
                            Shipping Cart
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
