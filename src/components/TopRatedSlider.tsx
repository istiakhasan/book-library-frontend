/* eslint-disable @next/next/no-img-element */
"use client";
import { useGetProductsQuery } from "@/redux/api/productApi";
import React from "react";
import Slider from "react-slick";


const topRatedItems = [
  "https://m.media-amazon.com/images/I/31FBuqA7G-L._AC_SY200_.jpg",
  "https://m.media-amazon.com/images/I/315Lf-CgzyL._AC_SY200_.jpg",
  "https://m.media-amazon.com/images/I/41WC+PcXxXL._AC_SY200_.jpg",
  "https://m.media-amazon.com/images/I/21Kcs-SpqrL._AC_SY200_.jpg",
  "https://m.media-amazon.com/images/I/41czR+q0ZfL._AC_SY200_.jpg",
  "https://m.media-amazon.com/images/I/41GoghB93SL._AC_SY200_.jpg",
  "https://m.media-amazon.com/images/I/31FlinTAttL._AC_SY200_.jpg",
  "https://m.media-amazon.com/images/I/31ZBHgR08sL._AC_SY200_.jpg",
  "https://m.media-amazon.com/images/I/518kAOipA2L._AC_SY200_.jpg",
];

const sliderSettings = {
  slidesToShow: 6,
  slidesToScroll: 3,
  arrows: true,
  autoplay: false,
  autoplaySpeed: 5000,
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

const TopRatedSlider = () => {
  const { data, isLoading } = useGetProductsQuery({ badge: "Top" });

  if (isLoading) return null;
  return (
    <div className="slider_wraper mb-3">
      <div className="common_slider_heading d-flex justify-content-between align-items-center">
        <h2 className="mb-0">Top Rated</h2>
        <a href="#" className="text-primary">
          Explore All deals
        </a>
      </div>

      <Slider {...sliderSettings}>
        {data?.data.map((item:any, index:any) => (
          <div key={index} className="px-2">
            <div className="new_arrival_slider">
              <img src={item?.images[0]?.url} alt={`Top Rated ${index}`} className="car_img img-fluid" />

              <div className="d-flex gap-2 mt-2">
                <div className="px-2 discount_box">
                  <span>25</span>
                  <span>% off</span>
                </div>
                <span className="cm_color fw-bold" style={{ fontSize: "12px" }}>
                  Deal
                </span>
              </div>

              <div className="card_content_footer">
                <span>$</span>
                <span>22.48</span>
                <del>$30.48</del>
              </div>

              <div style={{ fontSize: "12px" }}>
                Fight Right: How Successful Couples T…
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default TopRatedSlider;
