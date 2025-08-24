"use client";

import React from "react";
import Slider from "react-slick";
import ProductCard from "@/app/shop/_component/ProductCard";
import { useGetProductsQuery } from "@/redux/api/productApi";

// Custom arrow components
const NextArrow = (props: any) => {
 
  const { onClick } = props;
  return (
    <button
      className="slick-next"
      onClick={onClick}
      aria-label="Next"
      type="button"
      style={{ zIndex: 2 }}
    >
      ➡
    </button>
  );
};

const PrevArrow = (props: any) => {
  const { onClick } = props;
  return (
    <button
      className="slick-prev"
      onClick={onClick}
      aria-label="Previous"
      type="button"
      style={{ zIndex: 2 }}
    >
      ⬅
    </button>
  );
};

const AlsoLikedSlider = () => {
     const { data: productData, isLoading: productLoading } = useGetProductsQuery({
      page: 1,
      limit: 5,
      badge: "New Arrival",
    });
 const settings: any = {
  slidesToShow: 4,
  slidesToScroll: 1,
  infinite: true,
  speed: 500,
  arrows: true,
  nextArrow: <NextArrow />,
  prevArrow: <PrevArrow />,
  autoplay: true,
  autoplaySpeed: 5000,
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 576,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false, // optional: hide arrows on small screens
      },
    },
  ],
};


  return (
    <div className="also-liked-slider">
      <h2>Viewers Also Liked</h2>
      <div style={{height:"500px"}}>
        <Slider {...settings}>
        {productData?.data?.map((item:any, i:any) => (
          <div key={i}>
            <ProductCard item={item} />
          </div>
        ))}
        </Slider>
      </div>
    </div>
  );
};

export default AlsoLikedSlider;
