/* eslint-disable @next/next/no-img-element */
'use client';
import React from 'react';

const ShopOffer = () => {
  return (
    <section className="limited-offer-area"
                  style={{
        backgroundImage:
          "url('https://htmlcolorcodes.com/assets/images/colors/goldenrod-color-solid-background-1920x1080.png')",
      }}>
                <div className="container">
                    <div className="row align-items-center justify-content-between">
                        <div className="col-xl-5 col-lg-6 col-md-7">
                            <div className="limited-offer-left">
                                <div className="limited-offer-title">
                                    <span className="sub-title">exclusive
                                        offer</span>
                                    <h2 className="title">Smart Watch Bracelet</h2>
                                </div>
                                <div className="limited-offer-disc">
                                    <img
                                        src="https://themebeyond.com/html/venam/img/images/limited_offer_discount.png"
                                        alt="" />
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-4 col-md-5">
                            <div className="limited-offer-action">
                                <a href="#" className="btn">limited time offer</a>
                                <div className="amount-info">
                                    <span className="upto">UPTO</span>
                                    <span className="amount">$ 50.00</span>
                                    <span className="off">OFF</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <h2 className="limited-overlay-title">Vanam Top Sale
                    35<span>%</span></h2>
                <div className="limited-overlay-img"><img
                        src="img/images/limited_offer_img.png" alt="" /></div>
            </section>
  );
};

export default ShopOffer;
