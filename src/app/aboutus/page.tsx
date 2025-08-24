/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
"use client";
import Footer from "@/components/Footer";
import MobileMenuHeader from "@/components/MobileMenuHeader";
import React, { useState } from "react";
import SFHeader from "@/components/Header";
import { useGetProductsQuery } from "@/redux/api/productApi";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { decrementQuantity, incrementQuantity, incrementQuantityByInput } from "@/redux/slice/cartSlice";
import { message } from "antd";
import Link from "next/link";
import AboutArea from "./_component/AboutArea";
import FeatureArea from "./_component/FeatureArea";
import Testimonial from "./_component/Testimonial";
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

       <AboutArea />
       <FeatureArea />
       <Testimonial />
      </div>

      <Footer />
    </div>
  );
};

export default Page;
