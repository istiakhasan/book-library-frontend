/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
"use client";
import Footer from "@/components/Footer";
import MobileMenuHeader from "@/components/MobileMenuHeader";
import React, { useState } from "react";
import SFHeader from "@/components/Header";
import { useGetProductsQuery } from "@/redux/api/productApi";
import CheckoutForm from "./_component/Checkoutform";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import CommonForm from "@/components/forms/CommonForm";
import { useCreateOrderMutation } from "@/redux/api/orderApi";
import { message } from "antd";
import { clearCart } from "@/redux/slice/cartSlice";
const Page = () => {
  const [handleCreateOrder] = useCreateOrderMutation();
  const { cart, total } = useSelector((state: RootState) => state.cart);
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
          <h2>SHOPPING CHECKOUT</h2>
          <p>
            Home <strong className="ms-1 text-black">checkout</strong>
          </p>
        </section>
      </div>
      <CommonForm
        submitHandler={async (data: any,reset:any) => {
          try {
            const payload = {
              ...data,
              paymentMethod: "Cash on delivery",
              orderSource: "Website",
              orderType: "Regular",
              paymentStatus: "Pending",
              statusId: 1,
              products: cart?.map((item: any) => {
                return {
                  productId: item?.id,
                  productQuantity: item?.quantity,
                };
              }),
            };
            const res = await handleCreateOrder(payload).unwrap();
            if(res){
              message.success("Order placed successfully")
              reset()
              dispatch(clearCart())
            }
          } catch (error) {
            message.error('Something went wrong')
          }

          // console.log(cart);
        }}
      >
        <CheckoutForm />
      </CommonForm>

      <Footer />
    </div>
  );
};

export default Page;
