/* eslint-disable jsx-a11y/alt-text */
"use client";

import Slider from "react-slick";

const RecomandedBasedOnShoppingTrend = () => {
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
    const sliderSettings={
    slidesToShow: 6,
    slidesToScroll: 3,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1
        }
      }
    ],
    // autoplay: true,
    autoplaySpeed: 5000
  }
  return (
    <div className="slider_wraper mb-3">
      <div className="common_slider_heading">
        <h2 className="mb-0">Recomanded Based On shopping trend</h2>
        <a>Explore All deals</a>
      </div>

      <Slider {...sliderSettings} className="slider">
        {[...Array(6).keys()]?.map((item: any) => (
          <div key={item}>
            <div className="new_arrival_slider">
              <img
                className="car_img"
                src="https://m.media-amazon.com/images/I/51T5udmTJSL._AC_SY200_.jpg"
                alt=""
              />
              <div className="d-flex gap-2 mt-2">
                <div className="px-2 discount_box">
                  <span>25</span>
                  <span>% off</span>
                </div>
                <span
                  className="cm_color"
                  style={{ fontWeight: "bold", fontSize: "12px" }}
                >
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

export default RecomandedBasedOnShoppingTrend;
