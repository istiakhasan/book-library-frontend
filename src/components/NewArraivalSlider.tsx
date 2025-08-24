/* eslint-disable @next/next/no-img-element */
"use client";

import Slider from "react-slick";
import { useGetProductsQuery } from "@/redux/api/productApi";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const NewArrivalSlider = () => {
  const { data, isLoading } = useGetProductsQuery({ badge: "New Arrival" });

  if (isLoading) return null;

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

  return (
    <div className="slider_wraper mb-3">
      <div className="common_slider_heading d-flex justify-content-between align-items-center">
        <h2 className="mb-0">New Arrival</h2>
        <a href="#" className="text-primary">Explore All deals</a>
      </div>

      {/* Slick slider with class 'slider' as requested */}
      <Slider {...settings} className="slider">
        {data?.data?.map((item: any, index: number) => (
          <div key={index}>
            <div className="new_arrival_slider">
              <img className="car_img" src={item.images[0]?.url} alt="product" />
              <div className="d-flex gap-2 mt-2">
                <div className="px-2 discount_box">
                  <span>25</span>
                  <span>% off</span>
                </div>
                <span className="cm_color fw-bold" style={{ fontSize: 12 }}>Deal</span>
              </div>
              <div className="card_content_footer">
                <span>$</span>
                <span>{item.salePrice}</span>
                <del>${item.retailPrice}</del>
              </div>
              <div style={{ fontSize: 12 }}>{item.name}</div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default NewArrivalSlider;
