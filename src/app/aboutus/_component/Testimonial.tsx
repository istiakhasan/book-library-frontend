/* eslint-disable @next/next/no-img-element */
import React from "react";
import Slider from "react-slick";

const Testimonial = () => {
    const settings={
    slidesToShow: 3,
    slidesToScroll: 1,
    // prevArrow: '<button class="slick-prev" aria-label="Previous" type="button">Previous</button>',
    // nextArrow: '<button class="slick-next" aria-label="Next" type="button">Next</button>',
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ],
    autoplay: true,
    autoplaySpeed: 3000
  }
  return (
    <section className="testimonial-area py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="section-title text-center mb-60">
              <span className="sub-title">Our testimonial</span>
              <h2 className="title">happy customer quotes</h2>
            </div>
          </div>
        </div>

        <section>
          <div className="p-0 mb-3">
        
              <Slider {...settings} className="testimonial_slider">
                {[...Array(5).keys()]?.map((item: any) => (
                  <div key={item} className="testimonial-item text-center">
                    <div className="testi-avatar-img mb-5">
                      <img
                        height="88"
                        width="88"
                        src="https://upload.wikimedia.org/wikipedia/commons/3/36/Hopetoun_falls.jpg"
                        alt=""
                      />
                    </div>
                    <div className="testi-avatar-info">
                      <h5>Emma Watson</h5>
                      <span>
                        CEO of <strong>Amazon</strong>
                      </span>
                      <div className="rating">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                      </div>
                    </div>
                    <div className="testi-content">
                      <p>
                        “ In promotion and advertising, a testimonial show
                        consists of a persons written spoken statement extolling
                        the virtue of a product ”
                      </p>
                    </div>
                  </div>
                ))}
              </Slider>
        
          </div>
        </section>
      </div>
    </section>
  );
};

export default Testimonial;
