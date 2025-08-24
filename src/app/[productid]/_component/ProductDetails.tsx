/* eslint-disable @next/next/no-img-element */
'use client'
import GlobalModal from "@/components/GlobalModal";
import { addToCart } from "@/redux/slice/cartSlice";
import { RootState } from "@/redux/store";
import { message } from "antd";
import { useDispatch, useSelector } from "react-redux";
import React, { useState } from 'react';
import { jsPDF } from 'jspdf';

const ProductDetails = ({ product }: any) => {
  const dispatch = useDispatch();
  const { cart } = useSelector((state: RootState) => state.cart);
  const [quantity, setQuantity] = useState(0);
  const [readmore, setReadMore] = useState(false);
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

console.log(product,"my product");



  return (
    <div className="col-md-4">
      <div className="shop-details-content">
        <span className="stock-info">In Stock</span>
        <h2>{product?.name}</h2>
        <div className="shop-details-review">
          <div className="rating">
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
          </div>
          <span>- 3 Customer Reviews</span>
        </div>
        <div className="shop-details-price d-flex align-items-center gap-2">
          <h2>
            ${product?.salePrice} <del>${product?.retailPrice}</del>
          </h2>

          <h6
            onClick={() => setReadMore(true)}
            style={{ textDecoration: "underline", cursor: "pointer" }}
            className="text-primary"
          >
            একটু পড়ে দেখুন
          </h6>
        </div>
        <p>{product?.description}</p>

        <div className="perched-info">
          <div className="cart-plus">
            <form action="#">
              <div className="cart-plus-minus">
                <input type="text" value={quantity} readOnly />
                <div
                  onClick={() => {
                    if (quantity - 1 === 0) {
                      return message.error("Quantity should not be zero");
                    }
                    setQuantity(quantity - 1);
                  }}
                  className="dec qtybutton"
                >
                  -
                </div>
                <div
                  onClick={() => setQuantity(quantity + 1)}
                  className="inc qtybutton"
                >
                  +
                </div>
              </div>
            </form>
          </div>
          <span
            onClick={() => {
              if (quantity < 1) {
                return message.error("Quantity should not be zero");
              }
              dispatch(
                addToCart({
                  ...product,
                  quantity,
                })
              );
            }}
            className="product_details_btn add-card-btn"
          >
            ADD TO CART
          </span>
        </div>

        <div className="shop-details-bottom">
          <h5>
            <a href="#">
              <i className="far fa-heart"></i> Add To Wishlist
            </a>
          </h5>
          <ul className="ps-0">
            <li>
              <span>Tag : </span>
              <a href="#">clothing</a>
            </li>
          </ul>
        </div>
      </div>

      <GlobalModal
        closeModal={() => setReadMore(false)}
        openModal={() => setReadMore(true)}
        isModalOpen={readmore}
      >
      <div style={{height:"700px",overflowY:"scroll",border:"4px solid gray"}} className="mt-4">
        {
          product?.readMOreImages?.map((item:any,i:any)=>(
            <div key={i}>

            <img style={{width:"100%",height:"70vh"}} className="mb-3" src={item} alt=""  key={i}/>
            </div>
          ))
        }
      </div>
      </GlobalModal>
    </div>
  );
};

export default ProductDetails;
