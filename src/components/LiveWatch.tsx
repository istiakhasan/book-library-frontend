/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import Slider from "react-slick";

const liveProducts = [
  {
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/24701-nature-natural-beauty.jpg/1280px-24701-nature-natural-beauty.jpg",
    title:
      "vH essentials, Ph Balanced Daily Feminine Wash, Tea Tree Oil & Prebiotic, 6, Fl Oz, (Pack Of 1) 54306 Clear",
    price: "$5.99",
    original: "$6.99",
  },
  {
    img: "https://m.media-amazon.com/images/I/51Tm5Jc9CVL._AC_AA220_.jpg",
    title:
      "vH essentials, Ph Balanced Daily Feminine Wash, Tea Tree Oil & Prebiotic, 6, Fl Oz, (Pack Of 1) 54306 Clear",
    price: "$5.99",
    original: "$6.99",
  },
  {
    img: "https://m.media-amazon.com/images/I/51Tm5Jc9CVL._AC_AA220_.jpg",
    title:
      "vH essentials, Ph Balanced Daily Feminine Wash, Tea Tree Oil & Prebiotic, 6, Fl Oz, (Pack Of 1) 54306 Clear",
    price: "$5.99",
    original: "$6.99",
  },
  {
    img: "https://m.media-amazon.com/images/I/51Tm5Jc9CVL._AC_AA220_.jpg",
    title:
      "vH essentials, Ph Balanced Daily Feminine Wash, Tea Tree Oil & Prebiotic, 6, Fl Oz, (Pack Of 1) 54306 Clear",
    price: "$5.99",
    original: "$6.99",
  },
  {
    img: "https://m.media-amazon.com/images/I/51Tm5Jc9CVL._AC_AA220_.jpg",
    title:
      "vH essentials, Ph Balanced Daily Feminine Wash, Tea Tree Oil & Prebiotic, 6, Fl Oz, (Pack Of 1) 54306 Clear",
    price: "$5.99",
    original: "$6.99",
  },
  {
    img: "https://m.media-amazon.com/images/I/51Tm5Jc9CVL._AC_AA220_.jpg",
    title:
      "vH essentials, Ph Balanced Daily Feminine Wash, Tea Tree Oil & Prebiotic, 6, Fl Oz, (Pack Of 1) 54306 Clear",
    price: "$5.99",
    original: "$6.99",
  },
];


const sliderSettings = {
  slidesToShow: 4,
  slidesToScroll: 1,
  arrows: true,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
  ],
  autoplay: false,
  autoplaySpeed: 4000,
};

const LiveWatch = () => {
  return (
    <div className="slider_wraper mb-3">
      <div className="common_slider_heading d-flex justify-content-between align-items-center">
        <h2 className="mb-0">SindhuPlaza Live-Watch</h2>
        <a href="#" className="text-primary">
          See more from Sindhu Live
        </a>
      </div>

      <div className="row">
        <div className="col-md-4 h-auto">
          <div className="position-relative h-100">
            <video
              style={{ height: "100%" }}
              className="h-100"
              id="live_video_expand"
              controls
              src="/videos/slider_video.mp4"
            ></video>
            <div className="rounded-pill" id="expand-button">
              <i className="fa-solid fa-maximize"></i> Watch now
            </div>
          </div>
        </div>

        <div className="col-md-8 h-auto">
          <Slider {...sliderSettings}>
            {liveProducts.map((item, idx) => (
              <div className="save_item_card p-2" key={idx}>
                <img src={item.img} alt={item.title} className="img-fluid" />
                <p className="save_item_title">{item.title}</p>
                <p className="item_price">
                  <strong>{item.price}</strong> <del>{item.original}</del>
                </p>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default LiveWatch;
