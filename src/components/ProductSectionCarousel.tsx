/* eslint-disable @next/next/no-img-element */
'use client';

import { useGetCategoriesQuery } from "@/redux/api/categoryApi";
import React from "react";
import Slider from "react-slick";

const ProductSection: React.FC = () => {
  const {data,isLoading}=useGetCategoriesQuery(undefined)
  if(isLoading){
    return 
  }
  const productSliderSettings = {
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 6000,
    arrows: true,
    prevArrow: (
      <button className="slick-prev" aria-label="Previous" type="button">
        Previous
      </button>
    ),
    nextArrow: (
      <button className="slick-next" aria-label="Next" type="button">
        Next
      </button>
    ),
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };
  const categorys=data?.data
  return (
    <div className="product_wraper position-lg-relative h-full">
      {/* Bootstrap Carousel */}
      <div id="carouselExample" className="carousel slide top_slider" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item">
            <img
              src="https://images.pexels.com/photos/694740/pexels-photo-694740.jpeg"
              className="d-block w-100"
              alt="Nature"
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://img.freepik.com/free-vector/realistic-book-lovers-day-horizontal-background-with-composition-text-books-with-lamp-cup-vector-illustration_1284-77302.jpg"
              className="d-block w-100"
              alt="Amazon Banner 1"
            />
          </div>
          <div className="carousel-item active">
            <img
              src="https://i.pinimg.com/736x/0f/d7/3e/0fd73ebfe962090b575c70cf2b636372.jpg"
              className="d-block w-100"
              alt="Amazon Banner 2"
            />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* Product Slider Section */}
      <section className="product_section">
        <div className="p-0 mb-3">
          <Slider {...productSliderSettings} className="productSlider">
            {categorys?.map((_:any, index:any) => (
              <div className="card product_card p-3 h-auto" key={`gaming-${index}`}>
                <h2>{_?.label}</h2>
                <div className="card-body p-0 pt-2">
                  <div className="row">
                    {(_?.products?.length>4?_?.products?.slice(0,4):_?.products).map((product:any, i:any) => (
                      <div className="col-6 mb-2  text-center " key={i}>
                        <a style={{textDecoration:"none"}} className="no-underline" href="#">
                          <img
                            className="  sm_img"
                            src={product?.images[0]?.url}
                            alt="Headset"
                          />
                          <span className="d-block  p-0 mt-2">{product?.name?.length>20?`${product?.name?.slice(0,20)}...`:product?.name}</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
                <a className="see_more_btn">See more</a>
              </div>
            ))}

            {/* {[...Array(3)].map((_, index) => (
              <div className="card product_card p-2" key={`newyear-${index}`}>
                <h2>New year, new supplies</h2>
                <div className="card-body" style={{ cursor: 'pointer' }}>
                  <img
                    className="bg_img"
                    src="https://images-na.ssl-images-amazon.com/images/G/01/US-hq/2023/img/Consumer_Electronics/XCM_CUTTLE_1555947_2997386_379x304_1X_en_US._SY304_CB594429819_.jpg"
                    alt="New Year Supplies"
                  />
                </div>
                <a className="see_more_btn">See more</a>
              </div>
            ))} */}
          </Slider>
        </div>
      </section>
    </div>
  );
};

export default ProductSection;
