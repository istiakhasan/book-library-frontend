/* eslint-disable @next/next/no-img-element */
'use client'; // If you're using App Router and need client-side features

import React from 'react';
import Image from 'next/image';

const ProductInfo = () => {
  return (
    <div className="col-md-12">
      {/* Product details section */}
      <div className="product-desc-wrap">
        <ul className="nav nav-tabs my-5" id="myTab" role="tablist">
          <li className="nav-item">
            <a
              className="nav-link active"
              id="home-tab"
              data-toggle="tab"
              href="#home"
              role="tab"
              aria-controls="home"
              aria-selected="true"
            >
              Product Details
            </a>
          </li>
        </ul>

        <div className="tab-content" id="myTabContent">
          {/* Product details tab */}
          <div
            className="tab-pane fade show active"
            id="home"
            role="tabpanel"
            aria-labelledby="home-tab"
          >
            <div className="product-desc-content">
              <h4 className="title">Product Details</h4>
              <div className="row">
                <div className="col-xl-3 col-md-4">
                  <div className="product-desc-img">
                    <img
                      src="https://jureursicphotography.com/wp-content/uploads/2020/10/2020_02_21_Sephora-Favurite-Box5247.jpg"
                      alt="Product Description"
                      width={300}
                      height={300}
                    />
                  </div>
                </div>
                <div className="col-xl-9 col-md-8">
                  <h5 className="small-title">The Christina Fashion</h5>
                  <p>
                    Cramond Leopard &amp; Pythong Print Anorak Jacket In
                    Beige but also the leap into electronic typesetting,
                    remaining Lorem Ipsum is simply dummy text of the
                    printing and typesetting industry. Lorem Ipsum has been
                    the industrys standard dummy text ever since the 1500s,
                    when an unknown printer took a galley of type and
                    scrambled it to make a type specimen book.
                  </p>
                  <ul className="product-desc-list">
                    <li>65% poly, 35% rayon</li>
                    <li>Hand wash cold</li>
                    <li>Partially lined</li>
                    <li>Hidden front button closure with keyhole accents</li>
                    <li>Button cuff sleeves</li>
                    <li>Made in USA</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </div>
  );
};

export default ProductInfo;
