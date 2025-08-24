/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
"use client";
import Footer from "@/components/Footer";
import MobileMenuHeader from "@/components/MobileMenuHeader";
import React, { useState } from "react";
import SFHeader from "@/components/Header";
import { useGetProductsQuery } from "@/redux/api/productApi";
import RecomandedForYou from "./_compoent/RecomandedForYou";
import RecomandedBasedOnShoppingTrend from "./_compoent/RecomandedBasedOnShoppingTrend";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { decrementQuantity, incrementQuantity, incrementQuantityByInput } from "@/redux/slice/cartSlice";
import { message } from "antd";
import Link from "next/link";
const Page = () => {
  const {cart,total}=useSelector((state:RootState)=>state.cart)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortOption, setSortOption] = useState("Default Sorting");
  const dispatch=useDispatch()
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading } = useGetProductsQuery({
    page: currentPage,
    limit: 12,
  });  

  if (isLoading) return null;

  return (
    <div>
      <MobileMenuHeader />
      <SFHeader />
      {/* breadcrum start */}

      <div style={{ background: "#fefcfc" }}>
        <section className="common_page_header d-flex align-items-center justify-content-center flex-column">
          <h2>SHOPPING CART</h2>
          <p>Home</p>
        </section>

        <div className="cart_section">
          <div className="container mx-auto row">
            <div className="col-md-9">
              <div className="cm_box wishlist-area py-5 my-3">
                <div className="table-responsive-xl">
                  <table className="table mb-0">
                    <thead>
                      <tr>
                        <th colSpan={5}>
                          <div className="common_slider_heading">
                            <div>
                              <h2>Shopping Cart</h2>
                              <p
                                style={{
                                  color: "#007185",
                                  cursor: "pointer",
                                  fontSize: "12px",
                                  fontWeight: 600,
                                }}
                                className="mb-0"
                              >
                                Deselect all items
                              </p>
                            </div>
                          </div>
                        </th>
                        <th style={{ textAlign: "end" }}>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cart?.map((item: any,index:any) => (
                        <tr key={item}>
                          <td>
                            <input type="checkbox" />
                          </td>
                          <td className="product-thumbnail ">
                            <a href="productDetails.html">
                              <img
                                width="180"
                                height="180"
                                src={item?.images[0]?.url}
                              />
                            </a>
                          </td>
                          <td className="product-name">
                            <h4>
                              <a href="productDetails.html">
                                {item?.name}
                              </a>
                            </h4>

                            <div className="d-flex gap-3 align-items-center">
                              <div className="cart_badge">
                                <small>#1 Best Seller</small>
                              </div>
                              <p className="mb-0">
                                <small>in Feminine Washes</small>
                              </p>
                            </div>
                            <p className="mb-0">
                              Cramond Leopard &amp; Pythong Anorak
                            </p>
                            <span>65% poly, 35% rayon</span>
                            <p className="cart_item_footer">
                              <small>Delete</small>|
                              <small>Save for later</small>|<small>Share</small>
                            </p>
                          </td>
                          <td className="product-price">$ {item?.salePrice}</td>
                          <td className="product-quantity">
                            <div className="cart-plus">
                              <form action="#">
                                <div className="cart-plus-minus">
                                  <input type="text" value={item?.quantity} onChange={(e:any)=>{
                                    if(e.target.value <1){
                                      return message.error('Quantity should not be zero ')
                                    }
                                  dispatch(incrementQuantityByInput({index,value:Number(e.target.value)}))
                                  }} />
                                  <div onClick={()=>dispatch(decrementQuantity({index:index}))}  className="dec qtybutton">-</div>
                                  <div onClick={()=>dispatch(incrementQuantity({index:index}))} className="inc qtybutton">+</div>
                                </div>
                              </form>
                            </div>
                          </td>
                          <td className="product-subtotal pe-0">
                            <span>$ {item?.quantity*item?.salePrice}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* right part  */}

            <div className="col-md-3">
              <div className="cm_box my-3">
                <p className="sub_total ">
                  Subtotal ({cart?.length} items):{" "}
                  <strong className="cm_color">${total}</strong>
                </p>
                <Link href="/checkout">
                  <button className="checkout_btn">Proceed to checkout</button>
                </Link>
              </div>
              <div className="cm_box my-3">
                <h2 style={{ color: "#252525" }} className="fs-6 text-black">
                  Featured items you may like
                </h2>

                {[...Array(5).keys()]?.map((item: any) => (
                  <div key={item} className="feature_product_card mb-4">
                    <img src="https://images-na.ssl-images-amazon.com/images/W/MEDIAX_849526-T2/images/I/519TeVnHZhL._AC_UL200_SR200,200_.jpg" />
                    <div className="feature_card_body">
                      <p>
                        Lorem ipsum dolor sit, amet consectetur adipisicing
                        elit.{" "}
                      </p>
                      <div>
                        <span>
                          <i className="fa fa-star"></i>
                          <i className="fa fa-star"></i>
                          <i className="fa fa-star"></i>
                          <i className="fa fa-star"></i>
                          <i className="fa fa-star"></i>
                        </span>
                        <small>(20,00)</small>
                      </div>
                      <div className="cm_color">
                        <span style={{ fontSize: "16px" }}>$20.23</span>
                      </div>
                      <button>Add to Cart</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <RecomandedForYou />
        <RecomandedBasedOnShoppingTrend />
      </div>

      <Footer />
    </div>
  );
};

export default Page;
