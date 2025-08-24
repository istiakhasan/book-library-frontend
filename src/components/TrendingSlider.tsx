/* eslint-disable @next/next/no-img-element */
"use client";

import { useGetProductsQuery } from "@/redux/api/productApi";
import React from "react";
import Slider from "react-slick";

const trendingProducts = [
  "https://m.media-amazon.com/images/I/719jso00kqL._AC_SY200_.jpg",
  "https://m.media-amazon.com/images/I/71ieKqkc+gL._AC_SY200_.jpg",
  "https://m.media-amazon.com/images/I/51fd-ARdg7L._AC_SY200_.jpg",
  "https://m.media-amazon.com/images/I/61POocZniqL._AC_SY200_.jpg",
  "https://m.media-amazon.com/images/I/815FWesbK3L._AC_SY200_.jpg",
  "https://m.media-amazon.com/images/I/81sM+JebdSL._AC_SY200_.jpg",
  "https://m.media-amazon.com/images/I/618Y5w2XZYL._AC_SY200_.jpg",
  "https://m.media-amazon.com/images/I/81-1Rg2l-cL._AC_SY200_.jpg",
  "https://m.media-amazon.com/images/I/715ZHO7u4yL._AC_SY200_.jpg",
  "https://m.media-amazon.com/images/I/71rvw5HeoSL._AC_SY200_.jpg",
];

const TrendingSlider = () => {
  const { data, isLoading } = useGetProductsQuery({ badge: "Trending" });
    const NextArrow = (props: any) => {
    const { onClick } = props;
    return (
      <button className="slick-next" aria-label="Next" type="button" onClick={onClick}>
        Next
      </button>
    );
  };

  const PrevArrow = (props: any) => {
    const { onClick } = props;
    return (
      <button className="slick-prev" aria-label="Previous" type="button" onClick={onClick}>
        Previous
      </button>
    );
  };
   const settings = {
    slidesToShow: 6,
    slidesToScroll: 1,
    infinite: true,
    speed: 500,
    arrows: true,
    // autoplay: true, // Set to true if needed
    autoplaySpeed: 2000,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
    ],
  };
    if (isLoading) return null;
  return (
    <div className="slider_wraper mb-3">
      <div className="common_slider_heading d-flex justify-content-between align-items-center">
        <h2 className="mb-0">Trending</h2>
        <a href="#" className="text-primary">See more</a>
      </div>

      
        <Slider {...settings} className="trendingSlider d-flex gap-3 overflow-auto">
        {data?.data.map((item:any, index:any) => (
          <div key={index} style={{ minWidth: 200 }}>
            <div className="trending_slider">
              <img src={item?.images[0]?.url} alt={`Trending ${index}`} className="trending_image" />
            </div>
          </div>
        ))}
        </Slider>
  
    </div>
  );
};

export default TrendingSlider;
