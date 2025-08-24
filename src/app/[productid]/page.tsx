"use client";
import Footer from "@/components/Footer";
import MobileMenuHeader from "@/components/MobileMenuHeader";
import React from "react";
import SFHeader from "@/components/Header";
import ProductImageSlider from "./_component/ProductImageSlider";
import ProductDetails from "./_component/ProductDetails";
import DeliveryInfo from "./_component/DeliveryInfo";
import ProductInfo from "./_component/ProductInfo";
import AlsoLikedSlider from "./_component/AlsoLikeSlider";
import ProductReview from "./_component/ProductReview";
import { useGetProductByIdQuery } from "@/redux/api/productApi";
import { useParams } from "next/navigation";
const Page = () => {
  const params=useParams()
  const {data,isLoading}=useGetProductByIdQuery({
    id:params?.productid
  })
  if(isLoading) return
  console.log(data?.data,"product by id ");
  return (
    <div>
      <MobileMenuHeader />
      <SFHeader />
      {/* breadcrum start */}
      <section className="common_page_header d-flex align-items-center justify-content-center flex-column">
        <h2>SMART SHOP</h2>
        <p>
          Home <span className="dot mx-2"></span>
          <span className="cm_color_login fw-bold">Shop Right Sidebar</span>
        </p>
      </section>
      {/* breadcrum start */}

      <section className="row container px-0 pt-5 mx-auto pb-5">
        <div className="col-md-5 px-4">
          <ProductImageSlider images={data?.data?.data?.images?.map((item:any)=>{
          return {
            original:item?.url,
            thumbnail:item?.url,
          }
        })} />
        </div>
        <ProductDetails product={data?.data?.data} />
        <DeliveryInfo />
        <ProductInfo />
        <AlsoLikedSlider />
        <ProductReview />
      </section>
      <Footer />
    </div>
  );
};

export default Page;
